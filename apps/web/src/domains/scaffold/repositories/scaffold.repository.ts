import type { PagePathResolver } from "@/infra/content";
import type { Locale } from "next-intl";

export type ScaffoldRepository = {
  findScaffold: (locale: Locale, resolvePagePath: PagePathResolver) => Promise<unknown>;
};
