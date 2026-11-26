import "server-only";

import { getScaffold } from "../services/scaffold.service.server";

import { toAppNavbarIcons } from "./app-navbar-icons.server";
import { AppNavbarView } from "./app-navbar.view";

import type { PagePathResolver } from "@/infra/content";
import type { Locale } from "next-intl";

type AppNavbarProps = {
  locale: Locale;
  resolvePagePath: PagePathResolver;
};

export const AppNavbar = async ({ locale, resolvePagePath }: AppNavbarProps) => {
  const { navbar } = await getScaffold(locale, resolvePagePath);

  return <AppNavbarView {...navbar} icons={toAppNavbarIcons(navbar)} />;
};
