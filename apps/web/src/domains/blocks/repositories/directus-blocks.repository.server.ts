import "server-only";

import { directusServer } from "@/infra/directus/index.server";

import { createDirectusBlocksRepository } from "./directus-blocks.repository";

export const blocksRepository = createDirectusBlocksRepository(directusServer.query);
