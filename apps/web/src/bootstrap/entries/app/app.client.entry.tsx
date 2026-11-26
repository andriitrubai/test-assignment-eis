"use client";

import { DDSUIContextProvider } from "@eis/dds-ui";

import { Link } from "@/infra/routing";

import type { App } from "@/infra/types";

export const AppClientEntry: App.Entry = ({ children }) => {
  return <DDSUIContextProvider value={{ link: Link }}>{children}</DDSUIContextProvider>;
};
