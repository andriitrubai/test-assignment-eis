import { toDirectusLocale } from "@/infra/directus";
import { PageBlocksDocument } from "@/infra/directus/generated/graphql";

import { directusBlockCollections, toBlocks } from "../mappers/directus-page-blocks.mapper";

import type { BlocksRepository } from "./blocks.repository";
import type { DirectusServer } from "@/infra/directus/index.server";

export const createDirectusBlocksRepository = (query: DirectusServer["query"]): BlocksRepository => {
  return {
    findPageBlocks: async (pageId, locale, resolvePagePath) => {
      const response = await query(PageBlocksDocument, {
        pageId,
        language: toDirectusLocale(locale),
        collections: directusBlockCollections,
      });

      return toBlocks(response, { locale, resolvePagePath });
    },
  };
};
