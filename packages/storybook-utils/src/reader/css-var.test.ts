import { describe, expect, it } from "vitest";
import { toCssVar } from "./css-var";

describe("toCssVar", () => {
  it("dash-cases the category and joins the path", () => {
    expect(toCssVar("fontSizes", ["heading-xl"])).toBe("--font-sizes-heading-xl");
    expect(toCssVar("colors", ["white-alpha", "900"])).toBe("--colors-white-alpha-900");
  });

  it("escapes dots inside a key", () => {
    expect(toCssVar("spacing", ["0.5"])).toBe("--spacing-0\\.5");
  });
});
