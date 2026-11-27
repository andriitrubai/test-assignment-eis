import { appFooterMocks } from "../modules/app-footer/index";
import { appNavbarMocks } from "../modules/app-navbar/index";

import type { AppSettingsData } from "./app-settings.schema";

const full: AppSettingsData = { navbar: appNavbarMocks.full, footer: appFooterMocks.full };

const minimal: AppSettingsData = { navbar: appNavbarMocks.minimal, footer: appFooterMocks.minimal };

export const appSettingsMocks = { full, minimal };
