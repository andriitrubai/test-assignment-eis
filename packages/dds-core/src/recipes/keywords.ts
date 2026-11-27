import { defineRecipe } from "@pandacss/dev";

export const keywords = defineRecipe({
  className: "keywords",
  description: "Row of tags that either wraps onto further rows or stays on one clipped row",
  jsx: ["Keywords"],
  base: {
    display: "flex",
    alignItems: "center",
    gap: "2",
    width: "full",
    minWidth: "0",
    overflow: "hidden",
  },
  variants: {
    wrap: {
      true: { flexWrap: "wrap", rowGap: "2" },
      false: { flexWrap: "nowrap", "& > *": { flexShrink: "0" } },
    },
  },
  defaultVariants: { wrap: true },
});
