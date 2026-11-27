import { toAppFooterData } from "../modules/app-footer/directus/directus-app-footer.mapper";
import { toAppNavbarData } from "../modules/app-navbar/directus/directus-app-navbar.mapper";

import type { DirectusContentMapperContext } from "@/infra/directus";
import type { DirectusAppSettingsResponse } from "../types/directus-app-settings.types";

export const toAppSettingsData = (
  response: DirectusAppSettingsResponse,
  context: DirectusContentMapperContext,
): unknown => {
  const settings = response.settings;
  const header = settings?.header_translations?.[0];
  const footer = settings?.footer_translations?.[0];

  return {
    navbar: settings && header ? toAppNavbarData(header, settings.logo, context) : null,
    footer: settings && footer ? toAppFooterData(footer, settings.social_links, context) : null,
  };
};
