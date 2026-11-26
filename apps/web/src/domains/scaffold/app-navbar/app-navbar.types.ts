import type { AppNavbarData } from "./app-navbar.schema";
import type { ReactNode } from "react";

export type AppNavbarIcons = Readonly<Record<string, ReactNode>>;

export type AppNavbarViewProps = AppNavbarData & {
  icons: AppNavbarIcons;
};
