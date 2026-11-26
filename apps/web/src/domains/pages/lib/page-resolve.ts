import { toPagePath } from "./page-index";

import type { PageIndex } from "../models/page-tree.model";
import type { ResolvedPage } from "../models/page.model";
import type { Locale } from "next-intl";

const decodeSegment = (segment: string): string => {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
};

export const toRequestPath = (slug: readonly string[] | undefined): string => {
  return toPagePath((slug ?? []).map(decodeSegment));
};

export const resolvePageIn = (index: PageIndex, locale: Locale, path: string): ResolvedPage | null => {
  const page = index.find(locale, path);
  const title = page?.titles[locale];

  return page && title !== undefined ? { id: page.id, title, paths: page.paths } : null;
};

export const findTranslatedPathIn = (
  index: PageIndex,
  locales: readonly Locale[],
  locale: Locale,
  path: string,
): string | null => {
  for (const source of locales) {
    if (source === locale) {
      continue;
    }

    const page = index.find(source, index.findRedirect(source, path) ?? path);

    if (page) {
      return page.paths[locale] ?? "/";
    }
  }

  return null;
};
