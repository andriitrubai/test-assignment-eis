import "server-only";

import { directusServer } from "@/infra/directus/index.server";

import { createDirectusScaffoldRepository } from "./directus-scaffold.repository";

export const scaffoldRepository = createDirectusScaffoldRepository(directusServer.query);
