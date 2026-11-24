import "server-only";

import type { App } from "@/infra/types";

export const PublicServerEntry: App.Entry = ({ children }) => {
  return children;
};
