import "server-only";

import { findBlockError } from "../lib/find-block-error";
import { siteBlockRegistry } from "../registry/site-block-registry";
import { pageBlocksRepository } from "../repositories/directus-page-blocks.repository.server";

import { findPageByPath, getPageIndex, getPagePathResolver } from "./pages.service.server";
import { getSearchPopular } from "./site-search.service.server";

import type { Block } from "../models/block.model";
import type { PageBlocksOptions } from "../repositories/page-blocks.repository";
import type { Locale } from "next-intl";

export const getPageBlocks = async (pageId: string, locale: Locale, options?: PageBlocksOptions): Promise<Block[]> => {
  const [index, resolvePagePath] = await Promise.all([getPageIndex(), getPagePathResolver()]);

  const blocks = await pageBlocksRepository.findPageBlocks(
    pageId,
    locale,
    {
      resolvePagePath,
      pageTrail: index.findTrail(locale, pageId),
    },
    options,
  );

  return withSearchPopular(blocks, locale);
};

const hasHeroSearch = (block: Block): boolean =>
  block.key === "block-hero" &&
  typeof block.data === "object" &&
  block.data !== null &&
  (block.data as { showSearchBar?: unknown }).showSearchBar === true;

const withSearchPopular = async (blocks: Block[], locale: Locale): Promise<Block[]> => {
  if (!blocks.some(hasHeroSearch)) {
    return blocks;
  }

  const popular = await getSearchPopular(locale);

  return blocks.map((block) =>
    hasHeroSearch(block) ? { ...block, data: { ...(block.data as object), popular } } : block,
  );
};

export const findPageProblem = async (locale: Locale, path: string): Promise<string | null> => {
  const page = await findPageByPath(locale, path);

  if (page === null) {
    return null;
  }

  return findBlockError(siteBlockRegistry, await getPageBlocks(page.id, locale))?.message ?? null;
};
