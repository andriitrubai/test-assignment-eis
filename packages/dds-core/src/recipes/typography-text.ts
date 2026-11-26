import { defineRecipe } from "@pandacss/dev";
import { typographyVariants } from "./typography-variants";

export const typographyText = defineRecipe({
  className: "typography-text",
  description: "Body text from the Figma Text styles, with weight, italic, underline and uppercase overrides",
  jsx: ["Typography.Text"],
  variants: {
    size: {
      "2xl": { textStyle: "text.2xl", "--typography-uppercase-tracking": "normal" },
      xl: { textStyle: "text.xl", "--typography-uppercase-tracking": "normal" },
      lg: { textStyle: "text.lg", "--typography-uppercase-tracking": "normal" },
      base: { textStyle: "text.base", "--typography-uppercase-tracking": "normal" },
      sm: { textStyle: "text.sm", "--typography-uppercase-tracking": "0.2px" },
      xs: { textStyle: "text.xs", "--typography-uppercase-tracking": "0.005em" },
      xxs: { textStyle: "text.xxs", "--typography-uppercase-tracking": "0.01em" },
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
      true: {
        "&&": { textTransform: "uppercase", fontWeight: "bold", letterSpacing: "var(--typography-uppercase-tracking)" },
      },
    },
    ...typographyVariants,
  },
  defaultVariants: { size: "base" },
});
