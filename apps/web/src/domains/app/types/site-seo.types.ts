import type { SeoFields } from "@/infra/content";

export type SiteSeo = SeoFields & {
  titleSuffix: string | null;
};
