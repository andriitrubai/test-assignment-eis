import "server-only";

import { ContentAsset } from "@/infra/content/index.server";

import type { AppNavbarData } from "../app-navbar.schema";
import type { AppNavbarIcons } from "../app-navbar.types";

const toIconNames = ({ directions, topLinks }: AppNavbarData): string[] => {
  const names = [
    ...directions.flatMap(({ action }) => [action?.iconLeft, action?.iconRight]),
    ...topLinks.flatMap(({ iconLeft, iconRight }) => [iconLeft, iconRight]),
  ];

  return [...new Set(names.filter((name): name is string => typeof name === "string"))];
};

export const toAppNavbarIcons = (data: AppNavbarData): AppNavbarIcons => {
  return Object.fromEntries(toIconNames(data).map((name) => [name, <ContentAsset key={name} name={name} />]));
};
