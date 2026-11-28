import "server-only";

import { getSiteFiles } from "../services/site-files.service.server";

import type { SiteFiles } from "../types/site-files.types";

type SiteTextFile = keyof Pick<SiteFiles, "robotsTxt" | "llmsTxt">;

const notFound = (): Response => new Response(null, { status: 404 });

export const createSiteTextFileHandler = (file: SiteTextFile) => {
  return async (): Promise<Response> => {
    const text = (await getSiteFiles())[file];

    if (text === null) {
      return notFound();
    }

    return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
  };
};
