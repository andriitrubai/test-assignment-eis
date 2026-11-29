import { InvalidPayloadError } from "@directus/errors";
import { defineEndpoint } from "@directus/extensions-sdk";
import type { Knex } from "knex";

import { itemsServiceFactory } from "@eis/cms-common";

import { toSiteLanguage, type SiteLanguage } from "../languages";
import { searchConfig } from "../search-vector";

const resultLimit = 20;
const minimumQueryLength = 2;
const maximumQueryLength = 100;

const queryValue = (value: unknown): string => {
  const raw = Array.isArray(value) ? value[0] : value;

  return typeof raw === "string" ? raw.trim() : "";
};

type SearchRow = {
  page: number;
  title: string | null;
  description: string | null;
  page_type: string | null;
};

const matchingPages = async (database: Knex, language: SiteLanguage, query: string): Promise<SearchRow[]> => {
  const config = searchConfig(language);

  return database<SearchRow>("page_search")
    .where("language", language)
    .whereRaw("search_vector @@ plainto_tsquery(?::regconfig, ?)", [config, query])
    .orderByRaw("ts_rank(search_vector, plainto_tsquery(?::regconfig, ?)) desc", [config, query])
    .orderBy("title", "asc")
    .limit(resultLimit)
    .select("page", "title", "description", "page_type");
};

export default defineEndpoint((router, context) => {
  router.get("/", async (req, res, next) => {
    const language = toSiteLanguage(queryValue(req.query["lang"]));

    if (!language) {
      next(new InvalidPayloadError({ reason: "lang must be et or en" }));
      return;
    }

    const query = queryValue(req.query["q"]);

    if (query.length > maximumQueryLength) {
      next(new InvalidPayloadError({ reason: "q is too long" }));
      return;
    }

    try {
      const [popularItems] = await itemsServiceFactory(["popular_searches"], context);
      const popular = await popularItems.readByQuery({
        filter: { language: { _eq: language } },
        sort: ["sort"],
        limit: -1,
      });
      const results =
        query.length >= minimumQueryLength
          ? (await matchingPages(context.database, language, query)).map((row) => ({
              pageId: row.page,
              title: row.title ?? "",
              description: row.description ?? "",
              type: row.page_type,
            }))
          : [];

      res.json({
        lang: language,
        query,
        popular: popular.map((row) => row.query),
        results,
      });
    } catch (error) {
      next(error);
    }
  });
});
