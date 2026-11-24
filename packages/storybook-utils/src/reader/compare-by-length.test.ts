import { describe, expect, it } from "vitest";
import { compareByLength, toPixels } from "./compare-by-length";

describe("toPixels", () => {
  it("converts px and rem", () => {
    expect(toPixels("1px")).toBe(1);
    expect(toPixels("0.125rem")).toBe(2);
    expect(toPixels("auto")).toBeUndefined();
  });
});

describe("compareByLength", () => {
  it("sorts lengths ascending and puts non-lengths last", () => {
    const values = ["1rem", "full", "1px", "0rem", "0.125rem"].map((value) => ({ value }));

    expect(values.sort(compareByLength).map((item) => item.value)).toEqual(["0rem", "1px", "0.125rem", "1rem", "full"]);
  });
});
