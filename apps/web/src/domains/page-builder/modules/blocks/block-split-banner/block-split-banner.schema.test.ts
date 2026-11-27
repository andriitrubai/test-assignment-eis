import { describe, expect, it } from "vitest";

import { blockSplitBannerMocks } from "./block-split-banner.mock";
import { blockSplitBannerSchema } from "./block-split-banner.schema";

describe("blockSplitBannerSchema", () => {
  it.each(Object.entries(blockSplitBannerMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockSplitBannerSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...blockSplitBannerMocks.minimal, title: "" },
    { ...blockSplitBannerMocks.minimal, title: null },
    { ...blockSplitBannerMocks.minimal, direction: null },
    { ...blockSplitBannerMocks.minimal, direction: "up" },
    { ...blockSplitBannerMocks.minimal, buttons: null },
    { ...blockSplitBannerMocks.minimal, image: { src: "", width: null, height: null } },
    { ...blockSplitBannerMocks.full, buttons: [{ label: "Only a label" }] },
  ])("rejects %j", (value) => {
    expect(blockSplitBannerSchema.safeParse(value).success).toBe(false);
  });
});
