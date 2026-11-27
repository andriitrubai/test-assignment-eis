import { toDirectusLocale } from "@/infra/directus";
import { PageBlocksDocument, ServicesCatalogDocument } from "@/infra/directus/generated/graphql";

import { directusBlockCollections, toBlocks } from "../mappers/directus-page-blocks.mapper";
import {
  hasServicesCatalog,
  toServicesCatalogServices,
  withServicesCatalog,
} from "../modules/blocks/block-services-catalog/directus/directus-block-services-catalog.mapper";

import type { PageBlocksRepository } from "./page-blocks.repository";
import type { DirectusServer } from "@/infra/directus/index.server";

export const createDirectusPageBlocksRepository = (query: DirectusServer["query"]): PageBlocksRepository => {
  return {
    findPageBlocks: async (pageId, locale, { resolvePagePath, pageTrail }) => {
      const language = toDirectusLocale(locale);
      const context = { locale, resolvePagePath, pageTrail };
      const response = await query(PageBlocksDocument, { pageId, language, collections: directusBlockCollections });
      const blocks = toBlocks(response, context);

      if (!hasServicesCatalog(blocks)) {
        return blocks;
      }

      const services = await query(ServicesCatalogDocument, { language });

      return withServicesCatalog(blocks, toServicesCatalogServices(services, context));
    },
  };
};
