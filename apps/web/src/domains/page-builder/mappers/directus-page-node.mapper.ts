import { fromDirectusLocale } from "@/infra/directus";

import type { PageNode, PageTranslation, PageType } from "../models/page-tree.model";
import type { DirectusPage, DirectusPagePreviewResponse, DirectusPagesResponse } from "../types/directus-pages.types";
import type { Locale } from "next-intl";

const pageTypes: readonly PageType[] = ["home", "regular_page", "service_page"];

const toPageType = (type: string | null): PageType => {
  return pageTypes.find((candidate) => candidate === type) ?? "regular_page";
};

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

const toPageNode = (page: DirectusPage): PageNode => ({
  id: page.id,
  parentId: page.parent?.id ?? null,
  type: toPageType(page.type),
  updatedAt: toTimestamp(page.date_updated, page.date_created),
  translations: toTranslations(page),
});

export const toPageNodes = (data: DirectusPagesResponse): PageNode[] => {
  return data.pages.map(toPageNode);
};

export const toPreviewPageNode = (data: DirectusPagePreviewResponse): PageNode | null => {
  const [page] = data.pages;

  return page ? toPageNode(page) : null;
};
