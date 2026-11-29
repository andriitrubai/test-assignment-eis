import { describe, expect, it } from "vitest";

import { parseRichContent } from "./rich-content.parser.server";

const text = (value: string) => ({ type: "text", value });

describe("parseRichContent", () => {
  it("returns no blocks for empty input", () => {
    expect(parseRichContent(null)).toEqual([]);
    expect(parseRichContent("")).toEqual([]);
    expect(parseRichContent("<p>&nbsp;</p>\n<p> </p>")).toEqual([]);
  });

  it("decodes entities", () => {
    expect(parseRichContent("<p>Aitame ettev&otilde;tetel v&auml;listurgudele &#8222;EIS&#8220;</p>")).toEqual([
      { type: "paragraph", children: [text("Aitame ettevõtetel välisturgudele „EIS“")] },
    ]);
  });

  it("keeps the toolbar formatting", () => {
    expect(
      parseRichContent(
        '<p><strong>B</strong><b>b</b><em>I</em><i>i</i><span style="text-decoration: underline;">U</span><u>u</u><s>S</s><del>d</del>x<br>y</p>',
      ),
    ).toEqual([
      {
        type: "paragraph",
        children: [
          { type: "strong", children: [text("B")] },
          { type: "strong", children: [text("b")] },
          { type: "emphasis", children: [text("I")] },
          { type: "emphasis", children: [text("i")] },
          { type: "underline", children: [text("U")] },
          { type: "underline", children: [text("u")] },
          { type: "strike", children: [text("S")] },
          { type: "strike", children: [text("d")] },
          text("x"),
          { type: "break" },
          text("y"),
        ],
      },
    ]);
  });

  it("parses headings, lists and blockquotes", () => {
    expect(
      parseRichContent(
        "<h2>H2</h2><h3>H3</h3><h4>H4</h4><h1>H1</h1><h6>H6</h6><ul><li>One<ol><li>Nested</li></ol></li><li></li></ul><ol><li><p>Two</p></li></ol><blockquote><p>A</p><p>B</p></blockquote>",
      ),
    ).toEqual([
      { type: "heading", level: 2, children: [text("H2")] },
      { type: "heading", level: 3, children: [text("H3")] },
      { type: "heading", level: 4, children: [text("H4")] },
      { type: "heading", level: 2, children: [text("H1")] },
      { type: "heading", level: 4, children: [text("H6")] },
      {
        type: "list",
        ordered: false,
        items: [
          {
            children: [text("One")],
            lists: [{ type: "list", ordered: true, items: [{ children: [text("Nested")], lists: [] }] }],
          },
        ],
      },
      { type: "list", ordered: true, items: [{ children: [text("Two")], lists: [] }] },
      { type: "blockquote", children: [text("A"), { type: "break" }, text("B")] },
    ]);
  });

  it("wraps loose inline content into paragraphs and unwraps containers", () => {
    expect(parseRichContent("Plain <b>text</b><div><p>Inside</p>tail</div>")).toEqual([
      { type: "paragraph", children: [text("Plain "), { type: "strong", children: [text("text")] }] },
      { type: "paragraph", children: [text("Inside")] },
      { type: "paragraph", children: [text("tail")] },
    ]);
  });

  it("opens external links in a new tab without a target attribute", () => {
    const [block] = parseRichContent('<p><a href="https://eis.ee">e</a></p>');

    expect(block).toEqual({
      type: "paragraph",
      children: [{ type: "link", kind: "external", href: "https://eis.ee", newTab: true, children: [text("e")] }],
    });
  });

  it("classifies links and keeps only safe ones", () => {
    const [block] = parseRichContent(
      '<p><a href="/teenused">i</a><a href="https://eis.ee" target="_blank">e</a><a href="#top">h</a><a href="mailto:info@eis.ee">m</a><a href="tel:+372 627 9700">t</a><a href="javascript:alert(1)">j</a><a href="//evil.example">p</a><a href="data:text/html,x">d</a></p>',
    );

    expect(block).toEqual({
      type: "paragraph",
      children: [
        { type: "link", kind: "internal", href: "/teenused", newTab: false, children: [text("i")] },
        { type: "link", kind: "external", href: "https://eis.ee", newTab: true, children: [text("e")] },
        { type: "link", kind: "anchor", href: "#top", newTab: false, children: [text("h")] },
        { type: "link", kind: "mail", href: "mailto:info@eis.ee", newTab: false, children: [text("m")] },
        { type: "link", kind: "phone", href: "tel:+3726279700", newTab: false, children: [text("t")] },
        text("j"),
        text("p"),
        text("d"),
      ],
    });
  });

  it("drops dangerous markup and attributes", () => {
    expect(
      parseRichContent(
        '<p onclick="x()" class="c" style="color:red">Safe<script>alert(1)</script><img src=x onerror="alert(1)"><iframe src="https://evil.example"></iframe><style>p{}</style></p><!-- comment --><form><input value="x"></form>',
      ),
    ).toEqual([{ type: "paragraph", children: [text("Safe")] }]);
  });
});
