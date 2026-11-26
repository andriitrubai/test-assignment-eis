import { describe, expect, it } from "vitest";

import { blockCardsGridMocks } from "../blocks/block-cards-grid/block-cards-grid.mock";
import { blockHeroMocks } from "../blocks/block-hero/block-hero.mock";
import { parseBlock } from "../lib/parse-block";

import { siteBlockRegistry } from "./site-block-registry";

describe("siteBlockRegistry", () => {
  it("holds the blocks of the site", () => {
    expect(siteBlockRegistry.keys).toEqual(["block-hero", "block-cards-grid"]);
  });

  it("parses the mocks of its blocks", () => {
    const hero = parseBlock(siteBlockRegistry, { id: "1", key: "block-hero", data: blockHeroMocks.full });
    const cards = parseBlock(siteBlockRegistry, {
      id: "1",
      key: "block-cards-grid",
      data: blockCardsGridMocks.full,
    });

    expect(hero.data).toEqual(blockHeroMocks.full);
    expect(cards.data).toEqual(blockCardsGridMocks.full);
  });
});
