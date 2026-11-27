import type { Page, PageCrumb } from "./page.model";
import type { Locale } from "next-intl";

export type PageTranslation = {
  title: string;
  slug: string | null;
};

export type PageType = "home" | "regular_page" | "service_page";

export type PageNode = {
  id: string;
  parentId: string | null;
  type: PageType;
  updatedAt: string | null;
  translations: Partial<Record<Locale, PageTranslation>>;
};

export type PageIndex = {
  pages: readonly Page[];
  find: (locale: Locale, path: string) => Page | null;
  findRedirect: (locale: Locale, path: string) => string | null;
  findTrail: (locale: Locale, pageId: string) => PageCrumb[];
};
