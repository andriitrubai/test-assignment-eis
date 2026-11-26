import { css } from "@eis/dds-core/css";

import type { ReactNode } from "react";

type AppShellViewProps = {
  navbar: ReactNode;
  footer: ReactNode;
  children: ReactNode;
};

const shell = css({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gridTemplateRows: "auto 1fr auto",
  minHeight: "[100dvh]",
});

const navbarSlot = css({
  zIndex: 1,
});

export const AppShellView = ({ navbar, footer, children }: AppShellViewProps) => {
  return (
    <div className={shell}>
      <div className={navbarSlot}>{navbar}</div>
      <main>{children}</main>
      {footer}
    </div>
  );
};
