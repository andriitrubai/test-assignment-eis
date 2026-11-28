import "server-only";

import { directusServer } from "@/infra/directus/index.server";

import { createDirectusSiteFilesRepository } from "./directus-site-files.repository";

export const siteFilesRepository = createDirectusSiteFilesRepository(directusServer.query);
