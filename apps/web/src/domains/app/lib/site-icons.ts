import type { SiteFavicon } from "../types/site-files.types";
import type { Metadata } from "next";

export const toSiteIcons = (favicon: SiteFavicon | null): Metadata["icons"] => {
  if (favicon === null) {
    return undefined;
  }

  return { icon: { url: favicon.url, type: favicon.type ?? undefined } };
};
