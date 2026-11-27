import { describe, expect, it } from "vitest";

import { blockCardsGridMocks } from "../modules/blocks/block-cards-grid/index";
import { blockHeroMocks } from "../modules/blocks/block-hero/index";
import { blockSplitBannerMocks } from "../modules/blocks/block-split-banner/index";
import { parseBlock } from "../lib/parse-block";

import { siteBlockRegistry } from "./site-block-registry";

describe("siteBlockRegistry", () => {
  it("holds the blocks of the site", () => {
    expect(siteBlockRegistry.keys).toEqual(["block-hero", "block-cards-grid", "block-split-banner"]);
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

    expect(hero.data).toEqual(blockHeroMocks.full);
    expect(cards.data).toEqual(blockCardsGridMocks.full);
    expect(splitBanner.data).toEqual(blockSplitBannerMocks.full);
  });
});
