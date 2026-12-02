import "server-only";

import { directusServer } from "@/infra/directus/index.server";

import { createDirectusPagesRepository } from "./directus-pages.repository";
import { createPreviewQuery } from "./directus-preview-query.server";

import type { PagePreviewAuth } from "../lib/page-preview-session";

export const pagesRepository = createDirectusPagesRepository(directusServer.query);

export const createPreviewPagesRepository = (auth: PagePreviewAuth) => {
  return createDirectusPagesRepository(createPreviewQuery(auth));
};
