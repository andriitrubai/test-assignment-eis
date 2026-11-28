import type { SiteFiles } from "../types/site-files.types";

export type SiteFilesRepository = {
  findSiteFiles: () => Promise<SiteFiles>;
};
