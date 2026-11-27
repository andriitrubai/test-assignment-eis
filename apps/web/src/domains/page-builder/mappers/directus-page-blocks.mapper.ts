import { toBlockCardsGridData } from "../modules/blocks/block-cards-grid/directus/directus-block-cards-grid.mapper";
import { toBlockHeroData } from "../modules/blocks/block-hero/directus/directus-block-hero.mapper";
import { toBlockSplitBannerData } from "../modules/blocks/block-split-banner/directus/directus-block-split-banner.mapper";
import { toBlockTextCardsData } from "../modules/blocks/block-text-cards/directus/directus-block-text-cards.mapper";
import { toBlockListImageData } from "../modules/blocks/block-list-image/directus/directus-block-list-image.mapper";
import { toBlockHeroWithNumbersData } from "../modules/blocks/block-hero-with-numbers/directus/directus-block-hero-with-numbers.mapper";
import { toBlockServicesCatalogData } from "../modules/blocks/block-services-catalog/directus/directus-block-services-catalog.mapper";
import { toBlockCardsGrid2Data } from "../modules/blocks/block-cards-grid2/directus/directus-block-cards-grid2.mapper";
import { toBlockCtaData } from "../modules/blocks/block-cta/directus/directus-block-cta.mapper";
import { toBlockContentData } from "../modules/blocks/block-content/directus/directus-block-content.mapper";
import { toBlockSplitContentData } from "../modules/blocks/block-split-content/directus/directus-block-split-content.mapper";
import { toBlockHeroServiceData } from "../modules/blocks/block-hero-service/directus/directus-block-hero-service.mapper";
import { toBlockAttachmentsData } from "../modules/blocks/block-attachments/directus/directus-block-attachments.mapper";
import { toBlockContactFormData } from "../modules/blocks/block-contact-form/directus/directus-block-contact-form.mapper";
import { toBlockTabsData } from "../modules/blocks/block-tabs/directus/directus-block-tabs.mapper";
import { toBlockKey } from "../lib/block-key";

import type { Block } from "../models/block.model";
import type {
  DirectusBlockCollection,
  DirectusBlockItem,
  DirectusBlockMapper,
  DirectusBlockMapperContext,
  DirectusPageBlocksResponse,
} from "../types/directus-page-blocks.types";

type DirectusBlockMappers = {
  [TCollection in DirectusBlockCollection]?: DirectusBlockMapper<
    Extract<DirectusBlockItem, { __typename: TCollection }>
  >;
};

const directusBlockMappers = {
  block_hero: toBlockHeroData,
  block_cards_grid: toBlockCardsGridData,
  block_split_banner: toBlockSplitBannerData,
  block_text_cards: toBlockTextCardsData,
  block_list_image: toBlockListImageData,
  block_hero_with_numbers: toBlockHeroWithNumbersData,
  block_services_catalog: toBlockServicesCatalogData,
  block_cards_grid2: toBlockCardsGrid2Data,
  block_cta: toBlockCtaData,
  block_content: toBlockContentData,
  block_split_content: toBlockSplitContentData,
  block_hero_service: toBlockHeroServiceData,
  block_attachments: toBlockAttachmentsData,
  block_contact_form: toBlockContactFormData,
  block_tabs: toBlockTabsData,
} satisfies DirectusBlockMappers;

export const directusBlockCollections = Object.keys(directusBlockMappers);

const findMapper = (collection: string): DirectusBlockMapper<DirectusBlockItem> | null => {
  if (!Object.hasOwn(directusBlockMappers, collection)) {
    return null;
  }

  return directusBlockMappers[
    collection as keyof typeof directusBlockMappers
  ] as DirectusBlockMapper<DirectusBlockItem>;
};

export const toBlocks = (response: DirectusPageBlocksResponse, context: DirectusBlockMapperContext): Block[] => {
  const blocks: Block[] = [];
  const translation = response.pages_translations[0];
  const pageContext = { ...context, serviceDetails: translation?.pages_id?.service_details ?? null };

  for (const junction of translation?.blocks ?? []) {
    const item = junction?.item;
    const mapper = item ? findMapper(item.__typename) : null;

    if (!junction || !item || mapper === null) {
      continue;
    }

    blocks.push({ id: junction.id, key: toBlockKey(item.__typename), data: mapper(item, pageContext) });
  }

  return blocks;
};
