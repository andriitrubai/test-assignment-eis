import "server-only";

import { directusServer } from "@/infra/directus/index.server";

import { createDirectusPageBlocksRepository } from "./directus-page-blocks.repository";

export const pageBlocksRepository = createDirectusPageBlocksRepository(directusServer.query);
