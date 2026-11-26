import "server-only";

import { directusServer } from "@/infra/directus/index.server";

import { createDirectusPagesRepository } from "./directus-pages.repository";

export const pagesRepository = createDirectusPagesRepository(directusServer.query);
