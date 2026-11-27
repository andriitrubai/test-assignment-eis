import "server-only";

import { directusServer } from "@/infra/directus/index.server";

import { createDirectusAppSettingsRepository } from "./directus-app-settings.repository";

export const appSettingsRepository = createDirectusAppSettingsRepository(directusServer.query);
