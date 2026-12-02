import type { PagePreviewAuth } from "../../lib/page-preview-session";
import type { ResolvedPage } from "../../models/page.model";
import type { Locale } from "next-intl";

export type PageContentProps = {
  page: ResolvedPage;
  locale: Locale;
  preview?: PagePreviewAuth;
};
