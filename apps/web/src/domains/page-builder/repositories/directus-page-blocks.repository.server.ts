import "server-only";

import { directusServer } from "@/infra/directus/index.server";

import { createDirectusPageBlocksRepository } from "./directus-page-blocks.repository";
import { createPreviewQuery } from "./directus-preview-query.server";

import type { PagePreviewAuth } from "../lib/page-preview-session";

export const pageBlocksRepository = createDirectusPageBlocksRepository(directusServer.query);

export const createPreviewPageBlocksRepository = (auth: PagePreviewAuth) => {
  return createDirectusPageBlocksRepository(createPreviewQuery(auth));
};
