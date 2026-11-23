import { describe, expect, it } from "vitest";
import { ddsPreset } from "./index.ts";

describe("ddsPreset", () => {
  it("registers the button recipe", () => {
    expect(ddsPreset.theme?.recipes).toHaveProperty("button");
  });

  it("defines primitive and semantic color tokens", () => {
    expect(ddsPreset.theme?.tokens).toHaveProperty("colors");
    expect(ddsPreset.theme?.semanticTokens).toHaveProperty("colors");
  });
});
