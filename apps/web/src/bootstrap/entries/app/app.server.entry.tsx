import "server-only";

import { cx } from "@eis/dds-core/css";
import { fontVariables } from "@eis/dds-fonts/next";

import { DocumentShell } from "../document.shell";

import type { App } from "@/infra/types";

export const AppServerEntry: App.Entry = ({ children }) => {
  return (
    <DocumentShell lang="et" className={cx(...fontVariables)}>
      {children}
    </DocumentShell>
  );
};
