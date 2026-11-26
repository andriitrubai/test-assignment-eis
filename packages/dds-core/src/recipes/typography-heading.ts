import { defineRecipe } from "@pandacss/dev";
import { typographyVariants } from "./typography-variants";

export const typographyHeading = defineRecipe({
  className: "typography-heading",
  description: "Heading text from the Figma Heading text styles",
  jsx: ["Typography.Heading"],
  variants: {
    size: {
      max: { textStyle: "heading.max" },
      xxl: { textStyle: "heading.xxl" },
      xl: { textStyle: "heading.xl" },
      lg: { textStyle: "heading.lg" },
      md: { textStyle: "heading.md" },
      sm: { textStyle: "heading.sm" },
      xs: { textStyle: "heading.xs" },
      xxs: { textStyle: "heading.xxs" },
    },
    ...typographyVariants,
  },
  defaultVariants: { size: "md" },
});
