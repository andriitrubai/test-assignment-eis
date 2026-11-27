import type { DirectusContentMapperContext } from "@/infra/directus";
import type {
  BlockCardsGridFragment,
  BlockHeroFragment,
  BlockSplitBannerFragment,
  BlockTextCardsFragment,
  BlockListImageFragment,
  BlockServicesCatalogFragment,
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
export type DirectusBlockServicesCatalog = BlockServicesCatalogFragment;

export type DirectusServicesCatalogResponse = ServicesCatalogQuery;

export type DirectusBlockMapper<TItem> = (item: TItem, context: DirectusContentMapperContext) => unknown;
