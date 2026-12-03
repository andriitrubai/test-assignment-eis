import { hasLocale } from "next-intl";

import type { Locale } from "next-intl";

const previewPathPattern = /^\/api\/preview\/pages\/([1-9]\d{0,15})(?:\/([^/]+))?\/?$/;

export const toPagePreviewRenderPath = (
  pathname: string,
  searchParams: URLSearchParams,
  locales: readonly Locale[],
  defaultLocale: Locale,
): string | null => {
  const [, id, segment] = previewPathPattern.exec(pathname) ?? [];

  if (id === undefined) {
    return null;
  }

  if (segment !== undefined) {
    return `/api/preview/pages/${id}/${segment}`;
  }

  const requested = searchParams.get("locale");
  const locale = hasLocale(locales, requested) ? requested : defaultLocale;

  return `/api/preview/pages/${id}/${locale}`;
};

export const isPagePreviewRedirect = (searchParams: URLSearchParams): boolean => {
  return searchParams.get("redirect") === "1";
};
