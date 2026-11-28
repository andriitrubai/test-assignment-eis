import type { PagePathResolver } from "@/infra/content";
import type { Block } from "../models/block.model";
import type { PageCrumb } from "../models/page.model";
import type { Locale } from "next-intl";

export type PageBlocksContext = {
  resolvePagePath: PagePathResolver;
  pageTrail: readonly PageCrumb[];
};

export type PageBlocksOptions = {
  includeUnpublished: boolean;
};

export type PageBlocksRepository = {
  findPageBlocks: (
    pageId: string,
    locale: Locale,
    context: PageBlocksContext,
    options?: PageBlocksOptions,
  ) => Promise<Block[]>;
};
