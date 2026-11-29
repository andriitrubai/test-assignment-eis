import "server-only";

import { directusServer } from "@/infra/directus/index.server";

import { createDirectusSiteSeoRepository } from "./directus-site-seo.repository";

export const siteSeoRepository = createDirectusSiteSeoRepository(directusServer.query);
