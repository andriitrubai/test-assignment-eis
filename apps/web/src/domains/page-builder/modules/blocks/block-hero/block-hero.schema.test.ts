import { describe, expect, it } from "vitest";

import { blockHeroMocks } from "./block-hero.mock";
import { blockHeroSchema } from "./block-hero.schema";

describe("blockHeroSchema", () => {
  it.each(Object.entries(blockHeroMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockHeroSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...blockHeroMocks.minimal, title: "" },
    { ...blockHeroMocks.minimal, title: null },
    { ...blockHeroMocks.minimal, showSearchBar: null },
    { ...blockHeroMocks.minimal, buttons: null },
    { ...blockHeroMocks.minimal, image: { src: "", width: null, height: null } },
    { ...blockHeroMocks.full, buttons: [{ label: "Only a label" }] },
  ])("rejects %j", (value) => {
    expect(blockHeroSchema.safeParse(value).success).toBe(false);
  });
});
