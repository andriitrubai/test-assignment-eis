import type { Page } from "./page.model";
import type { Locale } from "next-intl";

export type PageTranslation = {
  title: string;
  slug: string | null;
};

export type PageNode = {
  id: string;
  parentId: string | null;
  isHomepage: boolean;
  updatedAt: string | null;
  translations: Partial<Record<Locale, PageTranslation>>;
};

export type PageIndex = {
  pages: readonly Page[];
  find: (locale: Locale, path: string) => Page | null;
  findRedirect: (locale: Locale, path: string) => string | null;
};
