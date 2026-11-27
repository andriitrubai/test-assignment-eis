import { describe, expect, it } from "vitest";

import { blockTextCardsMocks } from "./block-text-cards.mock";
import { blockTextCardsSchema } from "./block-text-cards.schema";

const [card] = blockTextCardsMocks.full.items;

describe("blockTextCardsSchema", () => {
  it.each(Object.entries(blockTextCardsMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockTextCardsSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...blockTextCardsMocks.minimal, title: "" },
    { ...blockTextCardsMocks.minimal, title: null },
    { ...blockTextCardsMocks.minimal, content: "" },
    { ...blockTextCardsMocks.minimal, items: null },
    { ...blockTextCardsMocks.minimal, buttons: null },
    { ...blockTextCardsMocks.minimal, items: [{ ...card, title: "" }] },
    { ...blockTextCardsMocks.minimal, items: [{ ...card, description: null }] },
    { ...blockTextCardsMocks.minimal, items: [{ ...card, link: { type: "page", href: "no-slash" } }] },
    { ...blockTextCardsMocks.minimal, buttons: [{ label: "Only a label" }] },
  ])("rejects %j", (value) => {
    expect(blockTextCardsSchema.safeParse(value).success).toBe(false);
  });
});
