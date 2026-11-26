import { blockCardsGrid } from "../blocks/block-cards-grid/block-cards-grid.block";
import { blockHero } from "../blocks/block-hero/block-hero.block";
import { createBlockRegistry } from "../lib/block-registry";

export const siteBlockRegistry = createBlockRegistry([blockHero, blockCardsGrid]);
