import "server-only";

import { directusServer } from "@/infra/directus/index.server";

import { createDirectusPageSeoRepository } from "./directus-page-seo.repository";

export const pageSeoRepository = createDirectusPageSeoRepository(directusServer.query);
