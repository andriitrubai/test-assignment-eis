import "server-only";

import { cache } from "react";

import { pageSeoRepository } from "../repositories/directus-page-seo.repository.server";

import type { SeoFields } from "@/infra/content";
import type { Locale } from "next-intl";

export const getPageSeo = cache(async (pageId: string, locale: Locale): Promise<SeoFields> => {
  return pageSeoRepository.findPageSeo(pageId, locale);
});
