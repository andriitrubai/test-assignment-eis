import { SiteFilesDocument } from "@/infra/directus/generated/graphql";

import { toSiteFiles } from "../mappers/directus-site-files.mapper";

import type { SiteFilesRepository } from "./site-files.repository";
import type { DirectusServer } from "@/infra/directus/index.server";

export const createDirectusSiteFilesRepository = (query: DirectusServer["query"]): SiteFilesRepository => {
  return {
    findSiteFiles: async () => toSiteFiles(await query(SiteFilesDocument, {})),
  };
};
