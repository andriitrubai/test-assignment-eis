import "server-only";

import { DocumentShell } from "../document.shell";

import type { App } from "@/infra/types";

export const AppServerEntry: App.Entry = ({ children }) => {
  return <DocumentShell lang="et">{children}</DocumentShell>;
};
