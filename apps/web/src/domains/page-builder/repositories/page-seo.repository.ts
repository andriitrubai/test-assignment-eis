import type { SeoFields } from "@/infra/content";
import type { Locale } from "next-intl";

export type PageSeoRepository = {
  findPageSeo: (pageId: string, locale: Locale) => Promise<SeoFields>;
};
