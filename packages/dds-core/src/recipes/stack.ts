import { defineRecipe } from "@pandacss/dev";
import { spacing } from "../tokens/primitives/spacing";

const spacingGaps = Object.fromEntries(Object.keys(spacing).map((key) => [key, { gap: key }]));

export const stack = defineRecipe({
  className: "stack",
  description: "Flex stack with the DDS layout stack gaps or the spacing scale",
  base: {
    display: "flex",
  },
  variants: {
    direction: {
      column: { flexDirection: "column" },
      row: { flexDirection: "row" },
    },
    gap: {
      xs: { gap: "layout.stack-gap.xs" },
      sm: { gap: "layout.stack-gap.sm" },
      md: { gap: "layout.stack-gap.md" },
      lg: { gap: "layout.stack-gap.lg" },
      ...spacingGaps,
    },
    align: {
      start: { alignItems: "flex-start" },
      center: { alignItems: "center" },
      end: { alignItems: "flex-end" },
      stretch: { alignItems: "stretch" },
      baseline: { alignItems: "baseline" },
    },
    justify: {
      start: { justifyContent: "flex-start" },
      center: { justifyContent: "center" },
      end: { justifyContent: "flex-end" },
      between: { justifyContent: "space-between" },
    },
    wrap: {
      true: { flexWrap: "wrap" },
    },
  },
});
