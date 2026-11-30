import { hasLocale } from "next-intl";

import { routing } from "./routing.config";

import type { Locale } from "next-intl";

export type LocalizedHref = { href: string; locale?: Locale };

const unlocalizedSegments = new Set(["api", "_next", "_vercel"]);

export const isRouteHref = (href: string): boolean => {
  if (!href.startsWith("/") || href.startsWith("//")) {
    return false;
  }

  const [pathname = ""] = href.split(/[?#]/);
  const [, segment = ""] = pathname.split("/");

  return !unlocalizedSegments.has(segment) && !pathname.includes(".");
};

export const toLocalizedHref = (href: string): LocalizedHref => {
  if (!href.startsWith("/") || href.startsWith("//")) {
    return { href };
  }

  const [, segment = "", ...rest] = href.split("/");

  return hasLocale(routing.locales, segment) ? { locale: segment, href: `/${rest.join("/")}` } : { href };
};
