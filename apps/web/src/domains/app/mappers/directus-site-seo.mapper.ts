import { toSeoFields } from "@/infra/directus";

import type { DirectusSiteSeoResponse } from "../types/directus-site-seo.types";
import type { SeoFields } from "@/infra/content";

export const toSiteSeo = (response: DirectusSiteSeoResponse): SeoFields => {
  return toSeoFields(response.settings?.seo_translations?.[0]?.seo);
};
