import "server-only";

import { AppClientEntry } from "./app.client.entry";
import { AppServerEntry } from "./app.server.entry";

import type { AppServerEntryProps } from "./app.server.entry";
import type { App } from "@/infra/types";

export const AppRootEntry: App.Entry<AppServerEntryProps> = ({ children, locale, messages }) => {
  return (
    <AppServerEntry locale={locale} messages={messages}>
      <AppClientEntry>{children}</AppClientEntry>
    </AppServerEntry>
  );
};
