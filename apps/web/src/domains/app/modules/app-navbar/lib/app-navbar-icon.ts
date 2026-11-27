import type { AppNavbarIcons } from "../app-navbar.types";

export const toAppNavbarIcon = (icons: AppNavbarIcons, name: string | null) => {
  return name === null ? undefined : icons[name];
};
