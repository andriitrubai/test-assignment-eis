import { describe, expect, it } from "vitest";
import { readRecipeVariants } from "./read-recipe-variants";
import { readStyles } from "./read-styles";

describe("readStyles", () => {
  it("returns one row per style with its properties", () => {
    const rows = readStyles({
      heading: { xl: { value: { fontSize: "heading-xl" }, description: "Section title" } },
    });

    expect(rows).toEqual([
      {
        name: "heading.xl",
        segments: ["heading", "xl"],
        properties: { fontSize: "heading-xl" },
        description: "Section title",
      },
    ]);
  });
});

describe("readRecipeVariants", () => {
  it("lists variants with their values and defaults", () => {
    const variants = readRecipeVariants({
      variants: { visual: { solid: {}, outline: {} }, size: { sm: {}, md: {} } },
      defaultVariants: { visual: "solid" },
    });

    expect(variants).toEqual([
      { name: "visual", values: ["solid", "outline"], defaultValue: "solid" },
      { name: "size", values: ["sm", "md"] },
    ]);
  });
});
