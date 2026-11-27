import { describe, expect, it } from "vitest";

import { blockHeroWithNumbersMocks } from "./block-hero-with-numbers.mock";
import { blockHeroWithNumbersSchema } from "./block-hero-with-numbers.schema";

const { figma } = blockHeroWithNumbersMocks;
const [crumb] = figma.breadcrumbs;
const [item] = figma.items;

describe("blockHeroWithNumbersSchema", () => {
  it.each(Object.entries(blockHeroWithNumbersMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockHeroWithNumbersSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...figma, title: "" },
    { ...figma, title: null },
    { ...figma, content: "" },
    { ...figma, breadcrumbs: null },
    { ...figma, breadcrumbs: [{ ...crumb, title: "" }] },
    { ...figma, breadcrumbs: [{ ...crumb, href: "https://eis.ee" }] },
    { ...figma, buttons: null },
    { ...figma, items: null },
    { ...figma, items: [{ ...item, title: "" }] },
    { ...figma, items: [{ ...item, description: null }] },
  ])("rejects %j", (value) => {
    expect(blockHeroWithNumbersSchema.safeParse(value).success).toBe(false);
  });
});
