import "server-only";

import { AppContactPopupProvider } from "../app-contact-popup";
import { AppFooter } from "../app-footer/index.server";
import { AppNavbar } from "../app-navbar/index.server";

import { AppShellView } from "./views/app-shell.view";

import type { PagePathResolver } from "@/infra/content";
import type { Locale } from "next-intl";
import type { ReactNode } from "react";

type AppShellProps = {
  locale: Locale;
  resolvePagePath: PagePathResolver;
  contactForm?: ReactNode;
  children: ReactNode;
};

export const AppShell = ({ locale, resolvePagePath, contactForm, children }: AppShellProps) => {
  return (
    <AppContactPopupProvider form={contactForm}>
      <AppShellView
        navbar={<AppNavbar locale={locale} resolvePagePath={resolvePagePath} />}
        footer={<AppFooter locale={locale} resolvePagePath={resolvePagePath} />}
      >
        {children}
      </AppShellView>
    </AppContactPopupProvider>
  );
};
