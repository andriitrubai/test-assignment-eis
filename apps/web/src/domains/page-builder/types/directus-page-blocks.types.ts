import type { PageCrumb } from "../models/page.model";
import type { DirectusContentMapperContext } from "@/infra/directus";
import type {
  BlockCardsGridFragment,
  BlockHeroFragment,
  BlockSplitBannerFragment,
  BlockTextCardsFragment,
  BlockListImageFragment,
  BlockHeroWithNumbersFragment,
  BlockServicesCatalogFragment,
  BlockCardsGrid2Fragment,
  BlockCtaFragment,
  BlockContentFragment,
  BlockSplitContentFragment,
  BlockHeroServiceFragment,
  BlockAttachmentsFragment,
  BlockContactFormFragment,
  BlockTabsFragment,
  PageBlocksQuery,
  ServicesCatalogQuery,
} from "@/infra/directus/generated/graphql";

export type DirectusPageBlocksResponse = PageBlocksQuery;

export type DirectusPageBlock = NonNullable<PageBlocksQuery["pages_translations"][number]["blocks"]>[number];

export type DirectusBlockItem = NonNullable<NonNullable<DirectusPageBlock>["item"]>;

export type DirectusBlockCollection = DirectusBlockItem["__typename"];

export type DirectusBlockHero = BlockHeroFragment;

export type DirectusBlockCardsGrid = BlockCardsGridFragment;

export type DirectusBlockSplitBanner = BlockSplitBannerFragment;
export type DirectusBlockTextCards = BlockTextCardsFragment;
export type DirectusBlockListImage = BlockListImageFragment;
export type DirectusBlockHeroWithNumbers = BlockHeroWithNumbersFragment;
export type DirectusBlockCardsGrid2 = BlockCardsGrid2Fragment;
export type DirectusBlockCta = BlockCtaFragment;
export type DirectusBlockContent = BlockContentFragment;
export type DirectusBlockSplitContent = BlockSplitContentFragment;
export type DirectusBlockHeroService = BlockHeroServiceFragment;
export type DirectusBlockAttachments = BlockAttachmentsFragment;
export type DirectusBlockContactForm = BlockContactFormFragment;
export type DirectusBlockTabs = BlockTabsFragment;

export type DirectusBlockServicesCatalog = BlockServicesCatalogFragment;

export type DirectusServicesCatalogResponse = ServicesCatalogQuery;

export type DirectusPageServiceDetails = NonNullable<
  NonNullable<PageBlocksQuery["pages_translations"][number]["pages_id"]>["service_details"]
>;

export type DirectusBlockMapperContext = DirectusContentMapperContext & {
  pageTrail: readonly PageCrumb[];
};

export type DirectusBlockPageContext = DirectusBlockMapperContext & {
  serviceDetails: DirectusPageServiceDetails | null;
};

export type DirectusBlockMapper<TItem> = (item: TItem, context: DirectusBlockPageContext) => unknown;
