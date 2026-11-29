import { toSeoFields } from "@/infra/directus";

import type { DirectusPageSeoResponse } from "../types/directus-page-seo.types";
import type { SeoFields } from "@/infra/content";

export const toPageSeo = (response: DirectusPageSeoResponse): SeoFields => {
  return toSeoFields(response.pages_translations[0]?.seo);
};
