import type { PagePaths } from "./page.model";
import type { Locale } from "next-intl";

export type PageRevalidationTarget = {
  locale: Locale;
  path: string;
  routePath: string;
};

export type PageRevalidationCheck = (target: PageRevalidationTarget) => Promise<string | null>;

export type SiteRevalidationCheck = () => Promise<string | null>;

export type PageIdResolver = (id: string) => Promise<PagePaths | null>;
