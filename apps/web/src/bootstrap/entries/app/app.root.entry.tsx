import "server-only";

import { AppClientEntry } from "./app.client.entry";
import { AppServerEntry } from "./app.server.entry";

import type { App } from "@/infra/types";

export const AppRootEntry: App.Entry = ({ children }) => {
  return (
    <AppServerEntry>
      <AppClientEntry>{children}</AppClientEntry>
    </AppServerEntry>
  );
};
