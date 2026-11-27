import { describe, expect, it } from "vitest";

import { splitBlockHeroTitle, toBlockHeroPlainText } from "./block-hero-text";

describe("toBlockHeroPlainText", () => {
  it("strips tags and collapses whitespace", () => {
    expect(toBlockHeroPlainText("<p>Aitame <strong>ettevõtetel</strong>&nbsp;areneda.</p>\n<p>Teine</p>")).toBe(
      "Aitame ettevõtetel areneda. Teine",
    );
  });

  it("decodes named and numeric entities", () => {
    expect(
      toBlockHeroPlainText("<p>ettev&otilde;tetel v&auml;listurgudele &#8222;EIS&#x201C; &amp; &unknown;</p>"),
    ).toBe("ettevõtetel välisturgudele „EIS“ & &unknown;");
  });
});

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
