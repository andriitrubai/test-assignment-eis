import "server-only";

import { getAppSettings } from "../../services/app-settings.service.server";

import { toAppNavbarIcons } from "./lib/app-navbar-icons.server";
import { AppNavbarView } from "./views/app-navbar.view";

import type { PagePathResolver } from "@/infra/content";
import type { Locale } from "next-intl";

type AppNavbarProps = {
  locale: Locale;
  resolvePagePath: PagePathResolver;
};

export const AppNavbar = async ({ locale, resolvePagePath }: AppNavbarProps) => {
  const { navbar } = await getAppSettings(locale, resolvePagePath);

  return <AppNavbarView {...navbar} icons={toAppNavbarIcons(navbar)} />;
};
