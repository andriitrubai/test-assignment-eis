import type { PagePathResolver } from "@/infra/content";
import type { Locale } from "next-intl";

export type AppSettingsRepository = {
  findAppSettings: (locale: Locale, resolvePagePath: PagePathResolver) => Promise<unknown>;
};
