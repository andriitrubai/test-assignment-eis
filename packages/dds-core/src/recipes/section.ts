import { defineRecipe } from "@pandacss/dev";

export const section = defineRecipe({
  className: "section",
  description: "Page section with the DDS vertical section padding",
  base: {
    overflow: "clip",
  },
  variants: {
    paddingY: {
      sm: { paddingBlock: "layout.section-padding-y.sm" },
      md: { paddingBlock: "layout.section-padding-y.md" },
      lg: { paddingBlock: "layout.section-padding-y.lg" },
    },
  },
  defaultVariants: { paddingY: "md" },
});
