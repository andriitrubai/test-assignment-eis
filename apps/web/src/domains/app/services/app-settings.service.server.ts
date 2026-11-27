import "server-only";

import { cache } from "react";

import { findAppSettingsError, parseAppSettings } from "../lib/parse-app-settings";
import { appSettingsRepository } from "../repositories/directus-app-settings.repository.server";

import type { PagePathResolver } from "@/infra/content";
import type { AppSettingsData } from "../schemas/app-settings.schema";
import type { Locale } from "next-intl";

export const getAppSettings = cache(
  async (locale: Locale, resolvePagePath: PagePathResolver): Promise<AppSettingsData> => {
    return parseAppSettings(await appSettingsRepository.findAppSettings(locale, resolvePagePath), locale);
  },
);

export const findAppSettingsProblem = async (
  locale: Locale,
  resolvePagePath: PagePathResolver,
): Promise<string | null> => {
  const data = await appSettingsRepository.findAppSettings(locale, resolvePagePath);

  return findAppSettingsError(data, locale)?.message ?? null;
};
