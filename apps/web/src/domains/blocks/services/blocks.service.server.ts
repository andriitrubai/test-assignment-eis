import "server-only";

import { findBlockError } from "../lib/find-block-error";
import { siteBlockRegistry } from "../registry/site-block-registry";
import { blocksRepository } from "../repositories/directus-blocks.repository.server";

import type { PagePathResolver } from "@/infra/content";
import type { Block } from "../models/block.model";
import type { Locale } from "next-intl";

export const getPageBlocks = async (
  pageId: string,
  locale: Locale,
  resolvePagePath: PagePathResolver,
): Promise<Block[]> => {
  return blocksRepository.findPageBlocks(pageId, locale, resolvePagePath);
};

export const findPageBlocksProblem = async (
  pageId: string,
  locale: Locale,
  resolvePagePath: PagePathResolver,
): Promise<string | null> => {
  const blocks = await blocksRepository.findPageBlocks(pageId, locale, resolvePagePath);

  return findBlockError(siteBlockRegistry, blocks)?.message ?? null;
};
