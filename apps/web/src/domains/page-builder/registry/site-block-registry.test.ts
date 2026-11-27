import { describe, expect, it } from "vitest";

import { blockCardsGridMocks } from "../modules/blocks/block-cards-grid/index";
import { blockCardsGrid2Mocks } from "../modules/blocks/block-cards-grid2/index";
import { blockHeroMocks } from "../modules/blocks/block-hero/index";
import { blockSplitBannerMocks } from "../modules/blocks/block-split-banner/index";
import { blockTextCardsMocks } from "../modules/blocks/block-text-cards/index";
import { blockListImageMocks } from "../modules/blocks/block-list-image/index";
import { parseBlock } from "../lib/parse-block";

import { siteBlockRegistry } from "./site-block-registry";

describe("siteBlockRegistry", () => {
  it("holds the blocks of the site", () => {
    expect(siteBlockRegistry.keys).toEqual([
      "block-hero",
      "block-cards-grid",
      "block-split-banner",
      "block-text-cards",
      "block-list-image",
      "block-cards-grid2",
    ]);
  });

  it("parses the mocks of its blocks", () => {
    const hero = parseBlock(siteBlockRegistry, { id: "1", key: "block-hero", data: blockHeroMocks.full });
    const cards = parseBlock(siteBlockRegistry, {
      id: "1",
      key: "block-cards-grid",
      data: blockCardsGridMocks.full,
    });

    const splitBanner = parseBlock(siteBlockRegistry, {
      id: "1",
      key: "block-split-banner",
      data: blockSplitBannerMocks.full,
    });
    const textCards = parseBlock(siteBlockRegistry, {
      id: "1",
      key: "block-text-cards",
      data: blockTextCardsMocks.full,
    });
    const listImage = parseBlock(siteBlockRegistry, {
      id: "1",
      key: "block-list-image",
      data: blockListImageMocks.full,
    });
    const cardsGrid2 = parseBlock(siteBlockRegistry, {
      id: "1",
      key: "block-cards-grid2",
      data: blockCardsGrid2Mocks.full,
    });

    expect(hero.data).toEqual(blockHeroMocks.full);
    expect(cards.data).toEqual(blockCardsGridMocks.full);
    expect(splitBanner.data).toEqual(blockSplitBannerMocks.full);
    expect(textCards.data).toEqual(blockTextCardsMocks.full);
    expect(listImage.data).toEqual(blockListImageMocks.full);
    expect(cardsGrid2.data).toEqual(blockCardsGrid2Mocks.full);
  });
});
