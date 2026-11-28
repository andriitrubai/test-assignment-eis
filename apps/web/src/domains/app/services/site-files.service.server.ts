import "server-only";

import { cache } from "react";

import { siteFilesRepository } from "../repositories/directus-site-files.repository.server";

import type { SiteFiles } from "../types/site-files.types";

export const getSiteFiles = cache(async (): Promise<SiteFiles> => {
  return siteFilesRepository.findSiteFiles();
});
