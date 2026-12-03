import type { SiteSeo } from "../types/site-seo.types";
import type { Locale } from "next-intl";

export type SiteSeoRepository = {
  findSiteSeo: (locale: Locale) => Promise<SiteSeo>;
};
