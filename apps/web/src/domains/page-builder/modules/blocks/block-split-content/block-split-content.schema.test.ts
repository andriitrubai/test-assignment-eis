import { describe, expect, it } from "vitest";

import { blockSplitContentMocks } from "./block-split-content.mock";
import { blockSplitContentSchema } from "./block-split-content.schema";

describe("blockSplitContentSchema", () => {
  it.each(Object.entries(blockSplitContentMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockSplitContentSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...blockSplitContentMocks.minimal, title: "" },
    { ...blockSplitContentMocks.minimal, title: null },
    { ...blockSplitContentMocks.minimal, content: "" },
    { title: "Only a title" },
  ])("rejects %j", (value) => {
    expect(blockSplitContentSchema.safeParse(value).success).toBe(false);
  });
});
