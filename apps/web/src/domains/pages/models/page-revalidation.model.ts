import type { Locale } from "next-intl";

export type PageRevalidationTarget = {
  locale: Locale;
  path: string;
  routePath: string;
};
