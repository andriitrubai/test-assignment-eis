import { defineRecipe } from "@pandacss/dev";
import { typographyVariants } from "./typography-variants";

export const typographyDisplay = defineRecipe({
  className: "typography-display",
  description: "Display text from the Figma Display text styles",
  jsx: ["Typography.Display"],
  variants: {
    size: {
      max: { textStyle: "display.max" },
      md: { textStyle: "display.md" },
      sm: { textStyle: "display.sm" },
    },
    ...typographyVariants,
  },
  defaultVariants: { size: "md" },
});
