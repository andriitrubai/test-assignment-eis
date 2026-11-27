import { createBlockRegistry } from "../lib/block-registry";
import { blockCardsGrid } from "../modules/blocks/block-cards-grid/index";
import { blockHero } from "../modules/blocks/block-hero/index";
import { blockListImage } from "../modules/blocks/block-list-image/index";

export const siteBlockRegistry = createBlockRegistry([blockHero, blockCardsGrid, blockListImage]);
