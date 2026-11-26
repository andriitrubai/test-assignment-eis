import { getPageAlternates } from "./page-alternates";

import type { Page, PageSitemapEntry } from "../models/page.model";
import type { Locale } from "next-intl";

const toAbsoluteUrl = (path: string, origin: URL): string => {
  return new URL(path, origin).href;
};

export const toPageSitemapEntries = (
  pages: readonly Page[],
  locales: readonly Locale[],
  origin: URL,
): PageSitemapEntry[] => {
  return pages.flatMap((page) => {
    return locales
      .filter((locale) => page.paths[locale] !== undefined)
      .map((locale) => {
        const alternates = getPageAlternates(page, locale);

        return {
          url: toAbsoluteUrl(alternates.canonical, origin),
          lastModified: page.updatedAt,
          languages: Object.fromEntries(
            Object.entries(alternates.languages).map(([language, path]) => [language, toAbsoluteUrl(path, origin)]),
          ),
        };
      });
  });
};
