import "server-only";

import { PublicClientEntry } from "./public.client.entry";
import { PublicServerEntry } from "./public.server.entry";

import type { App } from "@/infra/types";

export const PublicRootEntry: App.Entry = ({ children }) => {
  return (
    <PublicServerEntry>
      <PublicClientEntry>{children}</PublicClientEntry>
    </PublicServerEntry>
  );
};
