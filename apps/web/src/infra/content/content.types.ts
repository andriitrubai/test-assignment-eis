import type { Locale } from "next-intl";

export type PagePathResolver = (pageId: string, locale: Locale) => string | null;
