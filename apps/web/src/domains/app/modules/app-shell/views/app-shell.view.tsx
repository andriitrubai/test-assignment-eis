import { SkipLink } from "@eis/dds-ui";
import { useTranslations } from "next-intl";

import { AppShellNavbarView } from "./app-shell-navbar.view";
import { appShellViewStyles } from "./app-shell.view.styles";

import type { ReactNode } from "react";

const mainContentId = "main-content";

type AppShellViewProps = {
  navbar: ReactNode;
  footer: ReactNode;
  children: ReactNode;
};

export const AppShellView = ({ navbar, footer, children }: AppShellViewProps) => {
  const t = useTranslations("app.shell");

  return (
    <div className={appShellViewStyles.root}>
      <SkipLink href={`#${mainContentId}`} data-testid="skip-link">
        {t("skipToContent")}
      </SkipLink>
      <AppShellNavbarView>{navbar}</AppShellNavbarView>
      <main id={mainContentId} tabIndex={-1} className={appShellViewStyles.main}>
        {children}
      </main>
      {footer}
    </div>
  );
};
