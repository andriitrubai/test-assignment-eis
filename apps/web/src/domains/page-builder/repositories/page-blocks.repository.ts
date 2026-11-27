import type { PagePathResolver } from "@/infra/content";
import type { Block } from "../models/block.model";
import type { Locale } from "next-intl";

export type PageBlocksRepository = {
  findPageBlocks: (pageId: string, locale: Locale, resolvePagePath: PagePathResolver) => Promise<Block[]>;
};
