import { toDirectusLocale } from "@/infra/directus";
import { SiteSeoDocument } from "@/infra/directus/generated/graphql";

import { toSiteSeo } from "../mappers/directus-site-seo.mapper";

import type { SiteSeoRepository } from "./site-seo.repository";
import type { DirectusServer } from "@/infra/directus/index.server";

export const createDirectusSiteSeoRepository = (query: DirectusServer["query"]): SiteSeoRepository => {
  return {
    findSiteSeo: async (locale) => toSiteSeo(await query(SiteSeoDocument, { language: toDirectusLocale(locale) })),
  };
};
