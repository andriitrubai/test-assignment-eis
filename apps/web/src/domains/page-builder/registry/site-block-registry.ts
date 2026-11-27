import { createBlockRegistry } from "../lib/block-registry";
import { blockAttachments } from "../modules/blocks/block-attachments/index";
import { blockContactForm } from "../modules/blocks/block-contact-form/index";
import { blockCta } from "../modules/blocks/block-cta/index";
import { blockContent } from "../modules/blocks/block-content/index";
import { blockCardsGrid } from "../modules/blocks/block-cards-grid/index";
import { blockCardsGrid2 } from "../modules/blocks/block-cards-grid2/index";
import { blockHero } from "../modules/blocks/block-hero/index";
import { blockHeroService } from "../modules/blocks/block-hero-service/index";
import { blockHeroWithNumbers } from "../modules/blocks/block-hero-with-numbers/index";
import { blockListImage } from "../modules/blocks/block-list-image/index";
import { blockServicesCatalog } from "../modules/blocks/block-services-catalog/index";
import { blockSplitBanner } from "../modules/blocks/block-split-banner/index";
import { blockSplitContent } from "../modules/blocks/block-split-content/index";
import { blockTabs } from "../modules/blocks/block-tabs/index";
import { blockTextCards } from "../modules/blocks/block-text-cards/index";

export const siteBlockRegistry = createBlockRegistry([
  blockHero,
  blockCardsGrid,
  blockSplitBanner,
  blockTextCards,
  blockListImage,
  blockHeroWithNumbers,
  blockServicesCatalog,
  blockCardsGrid2,
  blockCta,
  blockContent,
  blockSplitContent,
  blockHeroService,
  blockAttachments,
  blockContactForm,
  blockTabs,
]);
