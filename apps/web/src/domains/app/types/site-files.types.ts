export type SiteFavicon = {
  id: string;
  url: string;
  type: string | null;
};

export type SiteFiles = {
  favicon: SiteFavicon | null;
  robotsTxt: string | null;
  llmsTxt: string | null;
};
