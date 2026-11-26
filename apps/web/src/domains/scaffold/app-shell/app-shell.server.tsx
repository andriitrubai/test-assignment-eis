import "server-only";

import { AppFooter } from "../app-footer/app-footer.server";
import { AppNavbar } from "../app-navbar/app-navbar.server";

import { AppShellView } from "./app-shell.view";

import type { PagePathResolver } from "@/infra/content";
import type { Locale } from "next-intl";
import type { ReactNode } from "react";

type AppShellProps = {
  locale: Locale;
  resolvePagePath: PagePathResolver;
  children: ReactNode;
};

export const AppShell = ({ locale, resolvePagePath, children }: AppShellProps) => {
  return (
    <AppShellView
      navbar={<AppNavbar locale={locale} resolvePagePath={resolvePagePath} />}
      footer={<AppFooter locale={locale} resolvePagePath={resolvePagePath} />}
    >
      {children}
    </AppShellView>
  );
};
