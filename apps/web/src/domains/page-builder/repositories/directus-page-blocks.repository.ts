import { toDirectusLocale } from "@/infra/directus";
import { PageBlocksDocument } from "@/infra/directus/generated/graphql";

import { directusBlockCollections, toBlocks } from "../mappers/directus-page-blocks.mapper";

import type { PageBlocksRepository } from "./page-blocks.repository";
import type { DirectusServer } from "@/infra/directus/index.server";

export const createDirectusPageBlocksRepository = (query: DirectusServer["query"]): PageBlocksRepository => {
  return {
    findPageBlocks: async (pageId, locale, { resolvePagePath, pageTrail }) => {
      const response = await query(PageBlocksDocument, {
        pageId,
        language: toDirectusLocale(locale),
        collections: directusBlockCollections,
      });

      return toBlocks(response, { locale, resolvePagePath, pageTrail });
    },
  };
};
