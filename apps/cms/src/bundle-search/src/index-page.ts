import type { ApiExtensionContext } from "@directus/types";

import { findAffectedPages, itemsServiceFactory } from "@eis/cms-common";

import { collectText } from "./collect-text";
import { toDirectusLanguage, toSiteLanguage } from "./languages";
import { ensureSearchVector } from "./search-vector";
import { toPlainText } from "./text";

type Database = ApiExtensionContext["database"];

const descriptionLength = 180;
const debounceMs = 400;

type TranslationRow = {
  id: number;
  languages_code: unknown;
  title: string | null;
  seo: { meta_description?: unknown } | null;
};

export const createSearchIndex = (context: ApiExtensionContext) => {
  let pending = new Set<string>();
  let timer: NodeJS.Timeout | undefined;

  const reindexPage = async (database: Database, pageId: string): Promise<void> => {
    const [pages, translations, detailTranslations, search] = await itemsServiceFactory(
      ["pages", "pages_translations", "service_details_translations", "page_search"],
      context,
      database,
    );

    await search.deleteByQuery({ filter: { page: { _eq: pageId } } });

    let page: { status: string; type: string; service_details: number | null } | undefined;

    try {
      const row = await pages.readOne(pageId);

      page = {
        status: row.status,
        type: row.type,
        service_details: typeof row.service_details === "number" ? row.service_details : null,
      };
    } catch {
      page = undefined;
    }

    if (!page || page.status !== "published") return;

    const rows = (await translations.readByQuery({
      filter: { pages_id: { _eq: pageId } },
      limit: -1,
    })) as TranslationRow[];
    const schema = await context.getSchema();

    for (const row of rows) {
      const language = toSiteLanguage(typeof row.languages_code === "string" ? row.languages_code : undefined);

      if (!language) continue;

      const directusLanguage = toDirectusLanguage(language);
      let description = typeof row.seo?.meta_description === "string" ? toPlainText(row.seo.meta_description) : "";

      if (!description && page.service_details != null) {
        const details = await detailTranslations.readByQuery({
          filter: {
            _and: [
              { service_details_id: { _eq: page.service_details } },
              { languages_code: { _eq: directusLanguage } },
            ],
          },
          limit: 1,
        });
        const detail = details[0];

        description = detail ? toPlainText(detail.short_description) : "";
      }

      const roots = [{ collection: "pages_translations", id: String(row.id) }];

      if (page.service_details != null) {
        roots.push({ collection: "service_details", id: String(page.service_details) });
      }

      const body = await collectText(context, database, schema, roots, directusLanguage);

      if (!description) description = body.slice(0, descriptionLength);

      await search.createOne({
        page: Number(pageId),
        language,
        title: row.title,
        description,
        page_type: page.type,
        body,
      });
    }
  };

  const reindexPublished = async (): Promise<void> => {
    try {
      await ensureSearchVector(context.database);
      const [pages] = await itemsServiceFactory(["pages"], context);
      const published = await pages.readByQuery({
        filter: { status: { _eq: "published" } },
        fields: ["id"],
        limit: -1,
      });

      for (const page of published) await reindexPage(context.database, String(page.id));

      console.log(`Search index rebuilt for ${published.length} pages`);
    } catch (error) {
      console.error("Search index rebuild failed", error);
    }
  };

  const flush = () => {
    const pageIds = [...pending];

    pending = new Set();
    timer = undefined;

    void (async () => {
      for (const pageId of pageIds) {
        try {
          await reindexPage(context.database, pageId);
        } catch (error) {
          console.error("Search index update failed", pageId, error);
        }
      }
    })();
  };

  const enqueue = async (collection: string, ids: readonly string[], database: Database): Promise<void> => {
    try {
      const schema = await context.getSchema();
      const effect = await findAffectedPages(context, database, schema, collection, ids);

      for (const pageId of effect.pageIds) pending.add(pageId);

      if (pending.size === 0) return;

      if (timer) clearTimeout(timer);

      timer = setTimeout(flush, debounceMs);
    } catch (error) {
      console.error("Search lookup failed", collection, error);
    }
  };

  return { reindexPublished, enqueue };
};
