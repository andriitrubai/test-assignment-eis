"use client";

import { createContext } from "@eis/dds-utils";
import type { BreadcrumbContextData } from "./breadcrumb.types";

export const [BreadcrumbContextProvider, useBreadcrumbContext] = createContext<BreadcrumbContextData>("Breadcrumb", {
  variant: "default",
  isLast: true,
});
