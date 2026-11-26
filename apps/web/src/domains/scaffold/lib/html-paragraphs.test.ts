import { describe, expect, it } from "vitest";

import { toHtmlParagraphs } from "./html-paragraphs";

describe("toHtmlParagraphs", () => {
  it("unwraps the paragraphs of CMS HTML and keeps their inline markup", () => {
    expect(toHtmlParagraphs('<p>Haldab <a href="/">EIS</a>.</p>')).toEqual(['Haldab <a href="/">EIS</a>.']);
    expect(toHtmlParagraphs('<p class="x">One</p>\n<p>Two</p>')).toEqual(["One", "Two"]);
  });

  it("drops empty paragraphs", () => {
    expect(toHtmlParagraphs("<p>One</p><p> </p><p></p>")).toEqual(["One"]);
  });

  it("keeps HTML that is not a list of paragraphs as one piece", () => {
    expect(toHtmlParagraphs("Plain <b>text</b>")).toEqual(["Plain <b>text</b>"]);
    expect(toHtmlParagraphs("<p>One</p><ul><li>Two</li></ul>")).toEqual(["<p>One</p><ul><li>Two</li></ul>"]);
  });

  it("gives no paragraph for null", () => {
    expect(toHtmlParagraphs(null)).toEqual([]);
  });
});
