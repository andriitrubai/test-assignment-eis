"use client";

import { DirectusClientProvider } from "@/infra/directus/index.client";

import type { App } from "@/infra/types";

export const AppClientEntry: App.Entry = ({ children }) => {
  return <DirectusClientProvider>{children}</DirectusClientProvider>;
};
