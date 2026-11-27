import { describe, expect, it } from "vitest";

import { blockListImageMocks } from "./block-list-image.mock";
import { blockListImageSchema } from "./block-list-image.schema";

const { full } = blockListImageMocks;
const [item] = full.items;

describe("blockListImageSchema", () => {
  it.each(Object.entries(blockListImageMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockListImageSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...full, title: "" },
    { ...full, title: null },
    { ...full, content1: "" },
    { ...full, direction: "up" },
    { ...full, direction: null },
    { ...full, items: null },
    { ...full, items: [{ ...item, title: "" }] },
    { ...full, items: [{ ...item, description: null }] },
    { ...full, items: [{ ...item, icon: "" }] },
  ])("rejects %j", (value) => {
    expect(blockListImageSchema.safeParse(value).success).toBe(false);
  });
});
