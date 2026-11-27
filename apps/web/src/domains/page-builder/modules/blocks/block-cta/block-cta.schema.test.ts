import { describe, expect, it } from "vitest";

import { blockCtaMocks } from "./block-cta.mock";
import { blockCtaSchema } from "./block-cta.schema";

describe("blockCtaSchema", () => {
  it.each(Object.entries(blockCtaMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockCtaSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...blockCtaMocks.minimal, title: "" },
    { ...blockCtaMocks.minimal, title: null },
    { ...blockCtaMocks.minimal, content: "" },
    { ...blockCtaMocks.minimal, buttons: null },
    { ...blockCtaMocks.full, buttons: [{ label: "Only a label" }] },
  ])("rejects %j", (value) => {
    expect(blockCtaSchema.safeParse(value).success).toBe(false);
  });
});
