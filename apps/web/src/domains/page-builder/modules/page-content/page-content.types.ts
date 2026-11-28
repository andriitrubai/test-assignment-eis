import type { ResolvedPage } from "../../models/page.model";
import type { Locale } from "next-intl";

export type PageContentProps = {
  page: ResolvedPage;
  locale: Locale;
  includeUnpublished?: boolean;
};
