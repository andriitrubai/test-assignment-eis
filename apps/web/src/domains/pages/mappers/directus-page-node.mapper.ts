import { fromDirectusLocale } from "@/infra/directus";

import type { PageNode, PageTranslation } from "../models/page-tree.model";
import type { DirectusPage, DirectusPagesResponse } from "../types/directus-pages.types";
import type { Locale } from "next-intl";

const toSlug = (slug: string | null): string | null => {
  const trimmed = slug?.trim().replace(/^\/+|\/+$/g, "") ?? "";

  return trimmed === "" ? null : trimmed;
};

const toTranslations = (page: DirectusPage): PageNode["translations"] => {
  const translations: Partial<Record<Locale, PageTranslation>> = {};

  for (const translation of page.translations ?? []) {
    const locale = fromDirectusLocale(translation?.languages_code?.code);

    if (!translation || locale === null || translations[locale] !== undefined) {
      continue;
    }

    const slug = toSlug(translation.slug);

    translations[locale] = { title: translation.title?.trim() || slug || "", slug };
  }

  return translations;
};

const toTimestamp = (...values: (string | null)[]): string | null => {
  const value = values.find((candidate) => candidate !== null && !Number.isNaN(Date.parse(candidate)));

  return value == null ? null : new Date(value).toISOString();
};

export const toPageNodes = (data: DirectusPagesResponse): PageNode[] => {
  return data.pages.map((page) => ({
    id: page.id,
    parentId: page.parent?.id ?? null,
    isHomepage: page.use_as_homepage === true,
    updatedAt: toTimestamp(page.date_updated, page.date_created),
    translations: toTranslations(page),
  }));
};
