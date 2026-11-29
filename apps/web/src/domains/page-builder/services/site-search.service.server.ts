import "server-only";

import { serverEnv } from "@/infra/env/index.server";

import { toSiteSearchResponse } from "../lib/site-search";

import { getPagePathResolver } from "./pages.service.server";

import type { SiteSearchResponse } from "../lib/site-search";
import type { Locale } from "next-intl";

const upstreamTimeout = 10_000;

export type SiteSearchOutcome = { ok: true; data: SiteSearchResponse } | { ok: false; status: number; body: unknown };

export const searchSite = async (locale: Locale, query: string): Promise<SiteSearchOutcome> => {
  const url = new URL("/search", serverEnv.directusUrl);

  url.searchParams.set("lang", locale);

  if (query !== "") {
    url.searchParams.set("q", query);
  }

  const response = await fetch(url, { signal: AbortSignal.timeout(upstreamTimeout), cache: "no-store" });
  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    return { ok: false, status: response.status, body };
  }

  return { ok: true, data: toSiteSearchResponse(body, locale, await getPagePathResolver()) };
};

export const getSearchPopular = async (locale: Locale): Promise<string[]> => {
  try {
    const outcome = await searchSite(locale, "");

    return outcome.ok ? outcome.data.popular : [];
  } catch {
    return [];
  }
};
