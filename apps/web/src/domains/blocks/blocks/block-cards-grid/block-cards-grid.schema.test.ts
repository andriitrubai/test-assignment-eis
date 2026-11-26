import { describe, expect, it } from "vitest";

import { blockCardsGridMocks } from "./block-cards-grid.mock";
import { blockCardsGridSchema } from "./block-cards-grid.schema";

const [card] = blockCardsGridMocks.full.items;

describe("blockCardsGridSchema", () => {
  it.each(Object.entries(blockCardsGridMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockCardsGridSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { title: "", items: [] },
    { title: null },
    { title: null, items: null },
    { title: null, items: [{ ...card, title: "" }] },
    { title: null, items: [{ ...card, description: null }] },
    { title: null, items: [{ ...card, link: { type: "page", href: "no-slash" } }] },
  ])("rejects %j", (value) => {
    expect(blockCardsGridSchema.safeParse(value).success).toBe(false);
  });
});
