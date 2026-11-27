import { defineSlotRecipe } from "@pandacss/dev";

export const metaDot = defineSlotRecipe({
  className: "meta-dot",
  description: "Row of meta items, such as a file type, size and date, separated by inline dots",
  jsx: ["MetaDot"],
  slots: ["root", "item", "dot", "separator"],
  base: {
    root: {
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      color: "fg.muted",
    },
    item: {
      flexShrink: "0",
    },
    dot: {
      display: "contents",
    },
    separator: {
      flexShrink: "0",
    },
  },
  variants: {
    size: {
      xs: {
        root: { columnGap: "1", rowGap: "1", minHeight: "5" },
        separator: { "&&": { height: "5", width: "2.5" } },
      },
      sm: {
        root: { columnGap: "1", rowGap: "1", minHeight: "5" },
        separator: { "&&": { height: "5" } },
      },
      md: {
        root: { columnGap: "1.5", rowGap: "1.5", minHeight: "6" },
        separator: { "&&": { height: "5" } },
      },
    },
  },
  defaultVariants: { size: "sm" },
});
