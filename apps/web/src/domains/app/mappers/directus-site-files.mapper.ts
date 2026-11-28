import { isDirectusAssetId, toDirectusAssetPath } from "@/infra/directus";

import type { DirectusSiteFilesResponse } from "../types/directus-site-files.types";
import type { SiteFavicon, SiteFiles } from "../types/site-files.types";

const toText = (value: string | null | undefined): string | null => {
  return value == null || value.trim() === "" ? null : value;
};

type DirectusFavicon = NonNullable<DirectusSiteFilesResponse["settings"]>["favicon"];

const toFavicon = (favicon: DirectusFavicon | undefined): SiteFavicon | null => {
  if (!favicon || !isDirectusAssetId(favicon.id)) {
    return null;
  }

  return { id: favicon.id, url: toDirectusAssetPath(favicon.id), type: favicon.type ?? null };
};

export const toSiteFiles = (response: DirectusSiteFilesResponse): SiteFiles => {
  const settings = response.settings;

  return {
    favicon: toFavicon(settings?.favicon),
    robotsTxt: toText(settings?.robots_txt),
    llmsTxt: toText(settings?.llms_txt),
  };
};
