import { appShellViewStyles } from "./app-shell.view.styles";

import type { ReactNode } from "react";

type AppShellViewProps = {
  navbar: ReactNode;
  footer: ReactNode;
  children: ReactNode;
};

export const AppShellView = ({ navbar, footer, children }: AppShellViewProps) => {
  return (
    <div className={appShellViewStyles.root}>
      <div className={appShellViewStyles.navbar}>{navbar}</div>
      <main>{children}</main>
      {footer}
    </div>
  );
};
