import type { SeoFields } from "@/infra/content";
import type { Locale } from "next-intl";

export type SiteSeoRepository = {
  findSiteSeo: (locale: Locale) => Promise<SeoFields>;
};
