import type { ApiExtensionContext, Relation, SchemaOverview } from "@directus/types";

import { itemsServiceFactory } from "./items-service-factory";
import type { Schema } from "./schema";

type Database = ApiExtensionContext["database"];

const openItems = async <const TCollection extends keyof Schema>(
  collection: TCollection,
  context: ApiExtensionContext,
  database: Database,
) => {
  const [items] = await itemsServiceFactory([collection], context, database);

  return items;
};

const pagesCollection = "pages";
const settingsCollection = "settings";
const maxDepth = 16;

export type PageEffect = {
  pageIds: Set<string>;
  settings: boolean;
  expandDescendants: boolean;
};

const isSkippedCollection = (collection: string): boolean => {
  return (
    collection.startsWith("directus_") ||
    collection === "languages" ||
    collection === "revalidation_log" ||
    collection === "page_search" ||
    collection === "popular_searches"
  );
};

const primaryKey = (schema: SchemaOverview, collection: string): string | null => {
  return schema.collections[collection]?.primary ?? null;
};

const outgoingValue = (relation: Relation, collection: string): boolean => {
  const related = relation.related_collection;

  if (relation.collection !== collection || related === null || relation.schema === null) return false;
  if (related.startsWith("directus_") || related === "languages") return false;
  if (collection === pagesCollection && relation.field === "parent") return false;

  return true;
};

const readIds = async (
  context: ApiExtensionContext,
  database: Database,
  collection: string,
  primary: string,
  column: string,
  value: string,
): Promise<string[]> => {
  try {
    const items = await openItems(collection as keyof Schema, context, database);
    const rows = await items.readByQuery({
      filter: { [column]: { _eq: value } },
      limit: -1,
    });

    return rows.map((row) => String(row[primary as keyof typeof row]));
  } catch (error) {
    console.error("Revalidation could not read related rows", collection, error);
    return [];
  }
};

const parentsOf = async (
  context: ApiExtensionContext,
  database: Database,
  schema: SchemaOverview,
  collection: string,
  id: string,
): Promise<{ collection: string; id: string }[]> => {
  const primary = primaryKey(schema, collection);

  if (primary === null) return [];

  let row: Record<string, unknown> | undefined;

  try {
    row = await (await openItems(collection as keyof Schema, context, database)).readOne(id);
  } catch (error) {
    console.error("Revalidation could not read the changed item", collection, id, error);
    row = undefined;
  }
  const parents: { collection: string; id: string }[] = [];

  for (const relation of schema.relations) {
    if (outgoingValue(relation, collection) && row) {
      const value = row[relation.field];

      if (value != null && relation.related_collection !== null) {
        parents.push({ collection: relation.related_collection, id: String(value) });
      }
    }

    const collectionField = relation.meta?.one_collection_field;

    if (collectionField && relation.meta?.one_allowed_collections?.includes(collection)) {
      const junctionPrimary = primaryKey(schema, relation.collection);

      if (junctionPrimary !== null) {
        try {
          const junctions = await openItems(relation.collection as keyof Schema, context, database);
          const rows = await junctions.readByQuery({
            filter: {
              _and: [{ [collectionField]: { _eq: collection } }, { [relation.field]: { _eq: id } }],
            },
            limit: -1,
          });

          for (const junction of rows) {
            parents.push({
              collection: relation.collection,
              id: String(junction[junctionPrimary as keyof typeof junction]),
            });
          }
        } catch (error) {
          console.error("Revalidation could not read a nested block", relation.collection, error);
        }
      }
    }

    if (
      relation.related_collection === collection &&
      relation.schema !== null &&
      !relation.collection.startsWith("directus_")
    ) {
      const ownerPrimary = primaryKey(schema, relation.collection);

      if (ownerPrimary !== null) {
        const ids = await readIds(context, database, relation.collection, ownerPrimary, relation.field, id);

        for (const ownerId of ids) parents.push({ collection: relation.collection, id: ownerId });
      }
    }
  }

  return parents;
};

export const findAffectedPages = async (
  context: ApiExtensionContext,
  database: Database,
  schema: SchemaOverview,
  collection: string,
  ids: readonly string[],
): Promise<PageEffect> => {
  const pageIds = new Set<string>();
  let settings = false;

  if (isSkippedCollection(collection)) return { pageIds, settings, expandDescendants: false };

  const queue = ids.map((id) => ({ collection, id, depth: 0 }));
  const seen = new Set<string>();

  while (queue.length > 0) {
    const current = queue.shift();

    if (current === undefined) continue;

    const key = `${current.collection}:${current.id}`;

    if (seen.has(key) || current.depth > maxDepth) continue;

    seen.add(key);

    if (current.collection === pagesCollection) {
      pageIds.add(current.id);
      continue;
    }

    if (current.collection === settingsCollection) {
      settings = true;
      continue;
    }

    if (isSkippedCollection(current.collection)) continue;

    const parents = await parentsOf(context, database, schema, current.collection, current.id);

    for (const parent of parents) queue.push({ ...parent, depth: current.depth + 1 });
  }

  return {
    pageIds,
    settings,
    expandDescendants: collection === pagesCollection || collection === "pages_translations",
  };
};
