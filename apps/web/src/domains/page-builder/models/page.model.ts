import type { Locale } from "next-intl";

export type PagePaths = Partial<Record<Locale, string>>;

export type Page = {
  id: string;
  updatedAt: string | null;
  titles: Partial<Record<Locale, string>>;
  paths: PagePaths;
};

export type PageCrumb = {
  title: string;
  href: string;
};

export type ResolvedPage = {
  id: string;
  title: string;
  paths: PagePaths;
};

export type PageAlternates = {
  canonical: string;
  languages: Record<string, string>;
};

export type PageSitemapEntry = {
  url: string;
  lastModified: string | null;
  languages: Record<string, string>;
};
