import type { ApiExtensionContext, SchemaOverview } from "@directus/types";

import { itemsServiceFactory, type Schema } from "@eis/cms-common";

import { toPlainText } from "./text";

type Database = ApiExtensionContext["database"];

const maxDepth = 16;

const skippedFields = new Set([
  "id",
  "sort",
  "status",
  "languages_code",
  "slug",
  "type",
  "collection",
  "item",
  "user_created",
  "user_updated",
  "date_created",
  "date_updated",
  "appearance",
  "icon",
  "icon_left",
  "icon_right",
]);

const isSkippedCollection = (collection: string): boolean => {
  return (
    collection.startsWith("directus_") ||
    collection === "languages" ||
    collection === "pages" ||
    collection === "page_search" ||
    collection === "popular_searches" ||
    collection === "revalidation_log"
  );
};

const stringsFrom = (value: unknown, target: string[]): void => {
  if (typeof value === "string") {
    const plain = toPlainText(value);

    if (plain) target.push(plain);
    return;
  }

  if (Array.isArray(value)) {
    for (const entry of value) stringsFrom(entry, target);
    return;
  }

  if (value && typeof value === "object") {
    for (const entry of Object.values(value)) stringsFrom(entry, target);
  }
};

const seoText = (value: unknown): string[] => {
  if (!value || typeof value !== "object") return [];

  const seo = value as { title?: unknown; meta_description?: unknown; focus_keyphrase?: unknown };
  const parts: string[] = [];

  for (const entry of [seo.title, seo.meta_description, seo.focus_keyphrase]) {
    if (typeof entry === "string") {
      const plain = toPlainText(entry);

      if (plain) parts.push(plain);
    }
  }

  return parts;
};

export const collectText = async (
  context: ApiExtensionContext,
  database: Database,
  schema: SchemaOverview,
  roots: readonly { collection: string; id: string }[],
  directusLanguage: string,
): Promise<string> => {
  const parts: string[] = [];
  const seen = new Set<string>();
  const services = new Map<
    string,
    {
      readOne(key: string): Promise<Record<string, unknown>>;
      readByQuery(query: { filter: Record<string, unknown>; limit: number }): Promise<Record<string, unknown>[]>;
    }
  >();

  const serviceFor = async (collection: string) => {
    const cached = services.get(collection);

    if (cached) return cached;

    const [service] = await itemsServiceFactory([collection as keyof Schema], context, database);
    const reader = service as {
      readOne(key: string): Promise<Record<string, unknown>>;
      readByQuery(query: { filter: Record<string, unknown>; limit: number }): Promise<Record<string, unknown>[]>;
    };

    services.set(collection, reader);

    return reader;
  };

  const visit = async (collection: string, id: string, depth: number): Promise<void> => {
    const key = `${collection}:${id}`;

    if (seen.has(key) || depth > maxDepth || isSkippedCollection(collection)) return;

    seen.add(key);

    const primary = schema.collections[collection]?.primary;

    if (!primary) return;

    let row: Record<string, unknown>;

    try {
      row = await (await serviceFor(collection)).readOne(id);
    } catch (error) {
      console.error("Search could not read page content", collection, id, error);
      return;
    }

    const language = row["languages_code"];

    if (typeof language === "string" && language !== directusLanguage) return;

    const fields = schema.collections[collection]?.fields ?? {};

    for (const [field, overview] of Object.entries(fields)) {
      if (skippedFields.has(field)) continue;

      const value = row[field];

      if (overview.type === "json") {
        parts.push(...(field === "seo" ? seoText(value) : []));
        if (field !== "seo") stringsFrom(value, parts);
        continue;
      }

      if ((overview.type === "string" || overview.type === "text") && typeof value === "string") {
        const plain = toPlainText(value);

        if (plain) parts.push(plain);
      }
    }

    for (const relation of schema.relations) {
      const collectionField = relation.meta?.one_collection_field;

      if (relation.collection === collection && collectionField) {
        const itemCollection = row[collectionField];
        const itemId = row[relation.field];

        if (typeof itemCollection === "string" && itemId != null) {
          await visit(itemCollection, String(itemId), depth + 1);
        }

        continue;
      }

      if (
        relation.collection === collection &&
        relation.related_collection &&
        relation.related_collection !== "abstract_link" &&
        relation.schema &&
        row[relation.field] != null
      ) {
        await visit(relation.related_collection, String(row[relation.field]), depth + 1);
      }

      // Reverse links from a shared row pull in every other use, including the other language.
      if (relation.related_collection === collection && relation.schema && relation.meta?.one_field) {
        const childPrimary = schema.collections[relation.collection]?.primary;

        if (!childPrimary) continue;

        try {
          const children = await (
            await serviceFor(relation.collection)
          ).readByQuery({
            filter: { [relation.field]: { _eq: id } },
            limit: -1,
          });

          for (const child of children) {
            await visit(relation.collection, String(child[childPrimary]), depth + 1);
          }
        } catch (error) {
          console.error("Search could not read nested content", relation.collection, error);
        }
      }
    }
  };

  for (const root of roots) await visit(root.collection, root.id, 0);

  return parts.join(" ");
};
