import { getPathname, routing } from "@/infra/routing";

import type { PageAlternates, ResolvedPage } from "../models/page.model";
import type { Locale } from "next-intl";

export const getPageAlternates = (page: Pick<ResolvedPage, "paths">, locale: Locale): PageAlternates => {
  const languages: Record<string, string> = {};

  for (const target of routing.locales) {
    const path = page.paths[target];

    if (path !== undefined) {
      languages[target] = getPathname({ href: path, locale: target });
    }
  }

  const defaultPath = languages[routing.defaultLocale];

  if (defaultPath !== undefined) {
    languages["x-default"] = defaultPath;
  }

  return {
    canonical: getPathname({ href: page.paths[locale] ?? "/", locale }),
    languages,
  };
};
