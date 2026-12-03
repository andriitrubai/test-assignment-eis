import "server-only";

import { cache } from "react";

import { serverEnv } from "@/infra/env/index.server";
import { routing } from "@/infra/routing";

import { createPreviewPagesRepository, pagesRepository } from "../repositories/directus-pages.repository.server";
import { buildPageIndex } from "../lib/page-index";
import { createPagePathResolver } from "../lib/page-path";
import { findTranslatedPathIn, resolvePageIn, toRequestPath } from "../lib/page-resolve";
import { toPageId } from "../lib/page-revalidation";
import { toPageSitemapEntries } from "../lib/page-sitemap";

import type { PagePreviewAuth } from "../lib/page-preview-session";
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

export const findPreviewPage = async (
  id: string,
  locale: Locale,
  auth: PagePreviewAuth,
): Promise<ResolvedPage | null> => {
  const pageId = toPageId({ id });

  if (pageId === null) {
    return null;
  }

  const [node, index] = await Promise.all([createPreviewPagesRepository(auth).findNodeById(pageId), getPageIndex()]);
  const title = node?.translations[locale]?.title;

  if (node === null || title === undefined) {
    return null;
  }

  return { id: node.id, title, paths: index.pages.find((page) => page.id === node.id)?.paths ?? {} };
};

export const findPublicPagePath = async (id: string, locale: Locale): Promise<string | null> => {
  const page = (await getPageIndex()).pages.find((candidate) => candidate.id === id);

  return page?.paths[locale] ?? null;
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
