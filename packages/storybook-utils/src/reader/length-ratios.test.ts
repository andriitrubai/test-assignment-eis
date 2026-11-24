import { describe, expect, it } from "vitest";
import { lengthRatios } from "./length-ratios";

describe("lengthRatios", () => {
  it("relates every length to the longest one and skips non-lengths", () => {
    const ratios = lengthRatios([
      { token: "sizes.72", value: "18rem" },
      { token: "sizes.96", value: "24rem" },
      { token: "sizes.px", value: "1px" },
      { token: "sizes.full", value: "100%" },
    ]);

    expect(Object.fromEntries(ratios)).toEqual({ "sizes.72": 0.75, "sizes.96": 1, "sizes.px": 1 / 384 });
  });
});
