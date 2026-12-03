import { toSeoFields } from "@/infra/directus";

import type { DirectusSiteSeoResponse } from "../types/directus-site-seo.types";
import type { SiteSeo } from "../types/site-seo.types";

export const toSiteSeo = (response: DirectusSiteSeoResponse): SiteSeo => {
  const translation = response.settings?.seo_translations?.[0];

  return {
    ...toSeoFields(translation?.seo),
    titleSuffix: translation?.title_suffix?.trim() || null,
  };
};
