import { createBlockRegistry } from "../lib/block-registry";
import { blockCardsGrid } from "../modules/blocks/block-cards-grid/index";
import { blockHero } from "../modules/blocks/block-hero/index";
import { blockTextCards } from "../modules/blocks/block-text-cards/index";

export const siteBlockRegistry = createBlockRegistry([blockHero, blockCardsGrid, blockTextCards]);
