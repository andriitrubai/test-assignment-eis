import { describe, expect, it } from "vitest";
import { figmaDesign, figmaReportSlug, figmaUrl, findFigmaVariant, type FigmaReference } from "./figma-design";

const reference: FigmaReference = {
  fileKey: "KEY",
  component: { id: "37:931", name: "Button" },
  variants: [
    { id: "37:1658", props: { type: "primary", size: "md" } },
    { id: "37:1700", props: { type: "primary", size: "sm" } },
    { id: "26235:52840", props: { type: "secondary", size: "md" } },
  ],
};

describe("figmaUrl", () => {
  it("writes the node id with dashes", () => {
    expect(figmaUrl("KEY", "26235:52840")).toBe("https://www.figma.com/design/KEY/?node-id=26235-52840");
  });
});

describe("findFigmaVariant", () => {
  it("returns the variant that matches all props", () => {
    expect(findFigmaVariant(reference, { type: "primary", size: "sm" }).id).toBe("37:1700");
  });

  it("throws when several variants match", () => {
    expect(() => findFigmaVariant(reference, { type: "primary" })).toThrow("2 Figma variants match");
  });

  it("throws when no variant matches", () => {
    expect(() => findFigmaVariant(reference, { type: "tertiary" })).toThrow("0 Figma variants match");
  });
});

describe("figmaDesign", () => {
  it("links the component set when no props are given", () => {
    const [embed, link, diff] = figmaDesign(reference).design;
    expect(embed.url).toBe("https://www.figma.com/design/KEY/?node-id=37-931");
    expect(link.url).toBe(embed.url);
    expect(diff.url).toBe("figma-viewer/index.html?component=button");
  });

  it("links the variant when props are given", () => {
    expect(figmaDesign(reference, { type: "secondary", size: "md" }).design[0].url).toBe(
      "https://www.figma.com/design/KEY/?node-id=26235-52840",
    );
  });
});

describe("figmaReportSlug", () => {
  it("turns the component name into a folder name", () => {
    expect(figmaReportSlug({ component: { id: "1:2", name: "Button - destructive" } })).toBe("button-destructive");
  });
});
