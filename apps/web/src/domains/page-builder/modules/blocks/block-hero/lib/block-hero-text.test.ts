import { describe, expect, it } from "vitest";

import { splitBlockHeroTitle } from "./block-hero-text";

describe("splitBlockHeroTitle", () => {
  it("separates the trailing dot", () => {
    expect(splitBlockHeroTitle("Anname hoogu Eesti majandusele.")).toEqual({
      text: "Anname hoogu Eesti majandusele",
      dot: true,
    });
  });

  it("keeps a title without a trailing dot", () => {
    expect(splitBlockHeroTitle("Kasva ettevõttena")).toEqual({ text: "Kasva ettevõttena", dot: false });
  });
});
