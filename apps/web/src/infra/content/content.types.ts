import type { Locale } from "next-intl";

export type PagePathResolver = (pageId: string, locale: Locale) => string | null;

export type SeoFields = {
  title: string | null;
  description: string | null;
  imageUrl: string | null;
  noIndex: boolean;
  noFollow: boolean;
};
