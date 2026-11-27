import { defineSlotRecipe } from "@pandacss/dev";

export const highlight = defineSlotRecipe({
  className: "highlight",
  description: "Highlighted fact with a pictogram, a heading, a text and a source, separated by dashed lines",
  jsx: ["Highlight.Item", "Highlight.Column"],
  slots: ["list", "root", "separatorStart", "separatorEnd", "content", "icon", "body", "text"],
  base: {
    list: {
      display: "flex",
      flexDirection: "column",
      listStyle: "none",
      margin: "0",
      padding: "0",
      "& > :last-child [data-highlight-end]": { display: "block" },
    },
    root: {
      position: "relative",
      display: "flex",
    },
    separatorStart: {
      display: "block",
      position: "absolute",
      top: "0",
      insetInline: "0",
    },
    separatorEnd: {
      display: "none",
      position: "absolute",
      bottom: "0",
      insetInline: "0",
    },
    content: {
      display: "flex",
      flexGrow: "1",
      minWidth: "0",
      gap: "6",
    },
    icon: {
      display: "inline-flex",
      flexShrink: "0",
      boxSize: "16",
    },
    body: {
      display: "flex",
      flexDirection: "column",
      flexGrow: "1",
      minWidth: "0",
      maxWidth: "container.md",
    },
    text: {
      display: "flex",
      flexDirection: "column",
    },
  },
  variants: {
    column: {
      false: { root: { flexDirection: "row", gap: "component.default.padding-x" } },
      true: { root: { flexDirection: "column", paddingBlock: "8" } },
    },
    sideIcon: {
      false: {
        content: { flexDirection: "column" },
        body: { gap: "6" },
        text: { gap: "4" },
      },
      true: {
        content: { flexDirection: "row" },
        body: { gap: "4", justifyContent: "center", minHeight: "16" },
        text: { gap: "2" },
      },
    },
    lastItem: {
      false: {},
      true: { separatorEnd: { display: "block" } },
    },
  },
  defaultVariants: { column: false, sideIcon: false, lastItem: false },
});
