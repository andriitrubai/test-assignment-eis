import * as z from "zod";

import { siteSearchPaths } from "@/infra/routing/routing-search";

import type { PagePathResolver } from "@/infra/content";
import type { Locale } from "next-intl";

export const siteSearchQueryMaxLength = 100;

export const siteSearchLocales = ["et", "en"] as const;

export const toSiteSearchHref = (locale: Locale, query: string): string => {
  const search = query.trim();

  return search === ""
    ? siteSearchPaths[locale]
    : `${siteSearchPaths[locale]}?${new URLSearchParams({ q: search }).toString()}`;
};

export type SiteSearchResult = {
  title: string;
  description: string;
  href: string;
  type: "home" | "regular_page" | "service_page";
};

export type SiteSearchResponse = {
  popular: string[];
  results: SiteSearchResult[];
};

const upstreamSchema = z.object({
  popular: z.array(z.string()).catch([]),
  results: z
    .array(
      z.object({
        pageId: z.union([z.number(), z.string()]),
        title: z.string(),
        description: z.string().nullable().catch(""),
        type: z.enum(["home", "regular_page", "service_page"]),
      }),
    )
    .catch([]),
});

export const isSiteSearchLocale = (value: string | null): value is Locale => {
  return siteSearchLocales.some((locale) => locale === value);
};

export const toSiteSearchResponse = (
  body: unknown,
  locale: Locale,
  resolvePagePath: PagePathResolver,
): SiteSearchResponse => {
  const parsed = upstreamSchema.safeParse(body);

  if (!parsed.success) {
    return { popular: [], results: [] };
  }

  return {
    popular: parsed.data.popular.map((item) => item.trim()).filter((item) => item !== ""),
    results: parsed.data.results.flatMap((result) => {
      const href = resolvePagePath(String(result.pageId), locale);

      return href === null
        ? []
        : [{ title: result.title, description: result.description ?? "", href, type: result.type }];
    }),
  };
};
