import "server-only";

import { cache } from "react";

import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing";

import { pagesRepository } from "../repositories/directus-pages.repository.server";
import { buildPageIndex } from "../lib/page-index";
import { createPagePathResolver } from "../lib/page-path";
import { findTranslatedPathIn, resolvePageIn, toRequestPath } from "../lib/page-resolve";
import { toPageSitemapEntries } from "../lib/page-sitemap";

import type { PageIndex } from "../models/page-tree.model";
import type { PageSitemapEntry, ResolvedPage } from "../models/page.model";
import type { PagePathResolver } from "@/infra/content";
import type { Locale } from "next-intl";

export const getPageIndex = cache(async (): Promise<PageIndex> => {
  return buildPageIndex(await pagesRepository.findPublishedNodes(), routing.locales);
});

export const resolvePage = async (
  locale: Locale,
  slug: readonly string[] | undefined,
): Promise<ResolvedPage | null> => {
  return resolvePageIn(await getPageIndex(), locale, toRequestPath(slug));
};

export const findPageByPath = async (locale: Locale, path: string): Promise<ResolvedPage | null> => {
  return resolvePageIn(await getPageIndex(), locale, path);
};

export const findPageRedirect = async (locale: Locale, slug: readonly string[] | undefined): Promise<string | null> => {
  return (await getPageIndex()).findRedirect(locale, toRequestPath(slug));
};

export const findTranslatedPath = async (
  locale: Locale,
  slug: readonly string[] | undefined,
): Promise<string | null> => {
  return findTranslatedPathIn(await getPageIndex(), routing.locales, locale, toRequestPath(slug));
};

export const getPagePathResolver = cache(async (): Promise<PagePathResolver> => {
  return createPagePathResolver(await getPageIndex());
});

export const getPageSitemap = async (): Promise<PageSitemapEntry[]> => {
  return toPageSitemapEntries((await getPageIndex()).pages, routing.locales, serverEnv.webPublicUrl);
};
