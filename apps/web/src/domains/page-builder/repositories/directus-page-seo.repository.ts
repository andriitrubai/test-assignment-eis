import { toDirectusLocale } from "@/infra/directus";
import { PageSeoDocument } from "@/infra/directus/generated/graphql";

import { toPageSeo } from "../mappers/directus-page-seo.mapper";

import type { PageSeoRepository } from "./page-seo.repository";
import type { DirectusServer } from "@/infra/directus/index.server";

export const createDirectusPageSeoRepository = (query: DirectusServer["query"]): PageSeoRepository => {
  return {
    findPageSeo: async (pageId, locale) => {
      return toPageSeo(await query(PageSeoDocument, { pageId, language: toDirectusLocale(locale) }));
    },
  };
};
