import { toDirectusLocale } from "@/infra/directus";
import { AppSettingsDocument } from "@/infra/directus/generated/graphql";

import { toAppSettingsData } from "../mappers/directus-app-settings.mapper";

import type { AppSettingsRepository } from "./app-settings.repository";
import type { DirectusServer } from "@/infra/directus/index.server";

export const createDirectusAppSettingsRepository = (query: DirectusServer["query"]): AppSettingsRepository => {
  return {
    findAppSettings: async (locale, resolvePagePath) => {
      const response = await query(AppSettingsDocument, { language: toDirectusLocale(locale) });

      return toAppSettingsData(response, { locale, resolvePagePath });
    },
  };
};
