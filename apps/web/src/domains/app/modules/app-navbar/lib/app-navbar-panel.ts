import type { AppNavbarItemData } from "../app-navbar.schema";

export const toAppNavbarPanelValue = (item: AppNavbarItemData): string => `item-${item.id}`;
