import "server-only";

import { getScaffold } from "../services/scaffold.service.server";

import { AppFooterView } from "./app-footer.view";

import type { PagePathResolver } from "@/infra/content";
import type { Locale } from "next-intl";

type AppFooterProps = {
  locale: Locale;
  resolvePagePath: PagePathResolver;
};

export const AppFooter = async ({ locale, resolvePagePath }: AppFooterProps) => {
  const { footer } = await getScaffold(locale, resolvePagePath);

  return <AppFooterView {...footer} />;
};
