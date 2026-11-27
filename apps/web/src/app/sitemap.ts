import { getPageSitemap } from "@/domains/page-builder/index.server";

import type { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const entries = await getPageSitemap();

  return entries.map((entry) => ({
    url: entry.url,
    lastModified: entry.lastModified ?? undefined,
    alternates: { languages: entry.languages },
  }));
};

export default sitemap;
