import { describe, expect, it } from "vitest";

import { blockCardsGrid2Mocks } from "./block-cards-grid2.mock";
import { blockCardsGrid2Schema } from "./block-cards-grid2.schema";

const [card] = blockCardsGrid2Mocks.full.items;

describe("blockCardsGrid2Schema", () => {
  it.each(Object.entries(blockCardsGrid2Mocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockCardsGrid2Schema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...blockCardsGrid2Mocks.minimal, title: "" },
    { ...blockCardsGrid2Mocks.minimal, title: null },
    { ...blockCardsGrid2Mocks.minimal, content: "" },
    { ...blockCardsGrid2Mocks.minimal, columnsCount: 1 },
    { ...blockCardsGrid2Mocks.minimal, columnsCount: null },
    { ...blockCardsGrid2Mocks.minimal, items: null },
    { ...blockCardsGrid2Mocks.minimal, items: [{ ...card, title: "" }] },
    { ...blockCardsGrid2Mocks.minimal, items: [{ ...card, description: null }] },
    { ...blockCardsGrid2Mocks.minimal, items: [{ ...card, link: { type: "page", href: "no-slash" } }] },
  ])("rejects %j", (value) => {
    expect(blockCardsGrid2Schema.safeParse(value).success).toBe(false);
  });
});
