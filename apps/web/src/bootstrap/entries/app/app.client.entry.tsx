"use client";

import { DDSUIContextProvider } from "@eis/dds-ui";

import { DirectusClientProvider } from "@/infra/directus/index.client";
import { Link } from "@/infra/routing";

import type { App } from "@/infra/types";

export const AppClientEntry: App.Entry = ({ children }) => {
  return (
    <DDSUIContextProvider value={{ link: Link }}>
      <DirectusClientProvider>{children}</DirectusClientProvider>
    </DDSUIContextProvider>
  );
};
