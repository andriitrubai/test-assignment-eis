import { describe, expect, it } from "vitest";

import { blockCardsGridMocks } from "../modules/blocks/block-cards-grid/index";
import { blockCardsGrid2Mocks } from "../modules/blocks/block-cards-grid2/index";
import { blockHeroMocks } from "../modules/blocks/block-hero/index";
import { blockSplitBannerMocks } from "../modules/blocks/block-split-banner/index";
import { blockTextCardsMocks } from "../modules/blocks/block-text-cards/index";
import { blockListImageMocks } from "../modules/blocks/block-list-image/index";
import { blockHeroWithNumbersMocks } from "../modules/blocks/block-hero-with-numbers/index";
import { blockServicesCatalogMocks } from "../modules/blocks/block-services-catalog/index";
import { blockCtaMocks } from "../modules/blocks/block-cta/index";
import { blockContentMocks } from "../modules/blocks/block-content/index";
import { blockSplitContentMocks } from "../modules/blocks/block-split-content/index";
import { blockAttachmentsMocks } from "../modules/blocks/block-attachments/index";
import { blockContactFormMocks } from "../modules/blocks/block-contact-form/index";
import { blockTabsMocks } from "../modules/blocks/block-tabs/index";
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
      "block-hero-with-numbers",
      "block-services-catalog",
      "block-cards-grid2",
      "block-cta",
      "block-content",
      "block-split-content",
      "block-hero-service",
      "block-attachments",
      "block-contact-form",
      "block-tabs",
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

    const heroWithNumbers = parseBlock(siteBlockRegistry, {
      id: "1",
      key: "block-hero-with-numbers",
      data: blockHeroWithNumbersMocks.figma,
    });
    const servicesCatalog = parseBlock(siteBlockRegistry, {
      id: "1",
      key: "block-services-catalog",
      data: blockServicesCatalogMocks.full,
    });
    const cta = parseBlock(siteBlockRegistry, { id: "1", key: "block-cta", data: blockCtaMocks.full });
    const content = parseBlock(siteBlockRegistry, { id: "1", key: "block-content", data: blockContentMocks.full });
    const splitContent = parseBlock(siteBlockRegistry, {
      id: "1",
      key: "block-split-content",
      data: blockSplitContentMocks.full,
    });
    const attachments = parseBlock(siteBlockRegistry, {
      id: "1",
      key: "block-attachments",
      data: blockAttachmentsMocks.withLinks,
    });
    const contactForm = parseBlock(siteBlockRegistry, {
      id: "1",
      key: "block-contact-form",
      data: blockContactFormMocks.full,
    });
    const tabs = parseBlock(siteBlockRegistry, { id: "1", key: "block-tabs", data: blockTabsMocks.figmaTabs });

    expect(hero.data).toEqual(blockHeroMocks.full);
    expect(cards.data).toEqual(blockCardsGridMocks.full);
    expect(splitBanner.data).toEqual(blockSplitBannerMocks.full);
    expect(textCards.data).toEqual(blockTextCardsMocks.full);
    expect(listImage.data).toEqual(blockListImageMocks.full);
    expect(heroWithNumbers.data).toEqual(blockHeroWithNumbersMocks.figma);
    expect(servicesCatalog.data).toEqual(blockServicesCatalogMocks.full);
    expect(cardsGrid2.data).toEqual(blockCardsGrid2Mocks.full);
    expect(cta.data).toEqual(blockCtaMocks.full);
    expect(content.data).toEqual(blockContentMocks.full);
    expect(splitContent.data).toEqual(blockSplitContentMocks.full);
    expect(attachments.data).toEqual(blockAttachmentsMocks.withLinks);
    expect(contactForm.data).toEqual(blockContactFormMocks.full);
    expect(tabs.data).toEqual(blockTabsMocks.figmaTabs);
  });
});
