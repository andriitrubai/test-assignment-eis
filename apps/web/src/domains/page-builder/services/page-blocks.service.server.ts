import "server-only";

import { findBlockError } from "../lib/find-block-error";
import { siteBlockRegistry } from "../registry/site-block-registry";
import { pageBlocksRepository } from "../repositories/directus-page-blocks.repository.server";

import { findPageByPath, getPageIndex, getPagePathResolver } from "./pages.service.server";

import type { Block } from "../models/block.model";
import type { PageBlocksOptions } from "../repositories/page-blocks.repository";
import type { Locale } from "next-intl";

export const getPageBlocks = async (pageId: string, locale: Locale, options?: PageBlocksOptions): Promise<Block[]> => {
  const [index, resolvePagePath] = await Promise.all([getPageIndex(), getPagePathResolver()]);

  return pageBlocksRepository.findPageBlocks(
    pageId,
    locale,
    {
      resolvePagePath,
      pageTrail: index.findTrail(locale, pageId),
    },
    options,
  );
};

export const findPageProblem = async (locale: Locale, path: string): Promise<string | null> => {
  const page = await findPageByPath(locale, path);

  if (page === null) {
    return null;
  }

  return findBlockError(siteBlockRegistry, await getPageBlocks(page.id, locale))?.message ?? null;
};
