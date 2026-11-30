"use client";

import "@/infra/validation";

import { DDSUIContextProvider } from "@eis/dds-ui";

import { DirectusClientProvider } from "@/infra/directus/index.client";
import { RoutingLink } from "@/infra/routing";

import type { App } from "@/infra/types";

export const AppClientEntry: App.Entry = ({ children }) => {
  return (
    <DDSUIContextProvider value={{ link: RoutingLink }}>
      <DirectusClientProvider>{children}</DirectusClientProvider>
    </DDSUIContextProvider>
  );
};
