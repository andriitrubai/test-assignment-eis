import { defineRecipe } from "@pandacss/dev";

export const icon = defineRecipe({
  className: "icon",
  description: "Square SVG box for DDS icons, pictograms and flags. The colour is inherited from the text colour.",
  base: {
    display: "inline-block",
    flexShrink: "0",
  },
  variants: {
    size: {
      12: { boxSize: "3" },
      14: { boxSize: "3.5" },
      16: { boxSize: "4" },
      18: { boxSize: "4.5" },
      20: { boxSize: "5" },
      22: { boxSize: "5.5" },
      24: { boxSize: "6" },
      28: { boxSize: "7" },
      32: { boxSize: "8" },
      48: { boxSize: "12" },
      64: { boxSize: "16" },
      72: { boxSize: "18" },
      96: { boxSize: "24" },
    },
  },
  defaultVariants: { size: 24 },
});
