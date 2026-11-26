import { defineRecipe } from "@pandacss/dev";
import { typographyVariants } from "./typography-variants";

export const typographyText = defineRecipe({
  className: "typography-text",
  description: "Body text from the Figma Text styles, with weight, italic, underline and uppercase overrides",
  jsx: ["Typography.Text"],
  variants: {
    size: {
      "2xl": { textStyle: "text.2xl" },
      xl: { textStyle: "text.xl" },
      lg: { textStyle: "text.lg" },
      base: { textStyle: "text.base" },
      sm: { textStyle: "text.sm" },
      xs: { textStyle: "text.xs" },
      xxs: { textStyle: "text.xxs" },
    },
    weight: {
      normal: { fontWeight: "normal" },
      bold: { fontWeight: "bold" },
    },
    italic: {
      true: { fontStyle: "italic" },
    },
    underline: {
      true: { textDecoration: "underline" },
    },
    uppercase: {
      true: { textTransform: "uppercase", fontWeight: "bold" },
    },
    ...typographyVariants,
  },
  compoundVariants: [
    { size: "sm", uppercase: true, css: { letterSpacing: "0.2px" } },
    { size: "xs", uppercase: true, css: { letterSpacing: "0.005em" } },
    { size: "xxs", uppercase: true, css: { letterSpacing: "0.01em" } },
  ],
  defaultVariants: { size: "base" },
});
