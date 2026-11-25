import { cache } from "react";

import { routing } from "./routing.config";
import { getPathname } from "./routing.navigation";

import type { Locale } from "next-intl";

export type ResolvedPage = {
  id: string;
  title: string;
  paths: Partial<Record<Locale, string>>;
};

export type PageResolver = (locale: Locale, slug: readonly string[]) => Promise<ResolvedPage | null>;

export type PageAlternates = {
  canonical: string;
  languages: Record<string, string>;
};

const resolveNothing: PageResolver = () => Promise.resolve(null);

const resolveByPath = cache((locale: Locale, path: string) => resolveNothing(locale, path.split("/")));

export const resolvePage: PageResolver = (locale, slug) => resolveByPath(locale, slug.join("/"));

export const findTranslatedPath = async (locale: Locale, slug: readonly string[]): Promise<string | null> => {
  const sources = routing.locales.filter((source) => source !== locale);
  const pages = await Promise.all(sources.map((source) => resolvePage(source, slug)));
  const page = pages.find((candidate) => candidate !== null);

  if (!page) {
    return null;
  }

  return page.paths[locale] ?? "/";
};

export const getPageAlternates = (page: ResolvedPage, locale: Locale): PageAlternates => {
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
