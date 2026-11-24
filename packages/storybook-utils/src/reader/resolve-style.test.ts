import { describe, expect, it } from "vitest";
import { indexTokens } from "./index-tokens";
import { resolveReferences } from "./resolve-references";
import { resolveStyle } from "./resolve-style";

const index = indexTokens([
  { token: "fontSizes.heading-xl", cssVar: "--font-sizes-heading-xl" },
  { token: "blurs.sm", cssVar: "--blurs-sm" },
  { token: "spacing.0.5", cssVar: "--spacing-0\\.5" },
]);

describe("resolveReferences", () => {
  it("replaces known references with CSS variables and keeps unknown ones", () => {
    expect(resolveReferences("blur({blurs.sm}) {spacing.0.5} {blurs.xxl}", index)).toBe(
      "blur(var(--blurs-sm)) var(--spacing-0\\.5) {blurs.xxl}",
    );
  });
});

describe("resolveStyle", () => {
  it("maps token names of typed properties and keeps literal values", () => {
    expect(resolveStyle({ fontSize: "heading-xl", letterSpacing: "0px", textDecoration: "underline" }, index)).toEqual({
      fontSize: "var(--font-sizes-heading-xl)",
      letterSpacing: "0px",
      textDecoration: "underline",
    });
  });

  it("resolves references inside values", () => {
    expect(resolveStyle({ backdropFilter: "blur({blurs.sm})" }, index)).toEqual({
      backdropFilter: "blur(var(--blurs-sm))",
    });
  });
});
