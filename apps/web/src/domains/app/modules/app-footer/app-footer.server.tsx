import "server-only";

import { getAppSettings } from "../../services/app-settings.service.server";

import { AppFooterView } from "./views/app-footer.view";

import type { PagePathResolver } from "@/infra/content";
import type { Locale } from "next-intl";

type AppFooterProps = {
  locale: Locale;
  resolvePagePath: PagePathResolver;
};

export const AppFooter = async ({ locale, resolvePagePath }: AppFooterProps) => {
  const { footer } = await getAppSettings(locale, resolvePagePath);

  return <AppFooterView {...footer} />;
};
