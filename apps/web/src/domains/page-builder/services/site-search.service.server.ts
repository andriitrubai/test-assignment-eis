import "server-only";

import { serverEnv } from "@/infra/env/index.server";
import { toBearerHeaders } from "@/shared/lib/http";

import { toSiteSearchResponse } from "../lib/site-search";

import { getPagePathResolver } from "./pages.service.server";

import type { SiteSearchResponse } from "../lib/site-search";
import type { Locale } from "next-intl";

const upstreamTimeout = 10_000;

const popularRevalidate = 60;

export type SiteSearchOutcome = { ok: true; data: SiteSearchResponse } | { ok: false; status: number; body: unknown };

export const searchSite = async (
  locale: Locale,
  query: string,
  cache: Pick<RequestInit, "cache" | "next"> = { cache: "no-store" },
): Promise<SiteSearchOutcome> => {
  const url = new URL("/search", serverEnv.directusUrl);

  url.searchParams.set("lang", locale);

  if (query !== "") {
    url.searchParams.set("q", query);
  }

  const response = await fetch(url, {
    headers: toBearerHeaders(serverEnv.websiteToken),
    signal: AbortSignal.timeout(upstreamTimeout),
    ...cache,
  });
  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    return { ok: false, status: response.status, body };
  }

  return { ok: true, data: toSiteSearchResponse(body, locale, await getPagePathResolver()) };
};

export const getSearchPopular = async (locale: Locale): Promise<string[]> => {
  try {
    const outcome = await searchSite(locale, "", { next: { revalidate: popularRevalidate } });

    return outcome.ok ? outcome.data.popular : [];
  } catch {
    return [];
  }
};
