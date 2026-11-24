import { defineRecipe } from "@pandacss/dev";

export const button = defineRecipe({
  className: "button",
  description: "Action button (placeholder until DDS 2.0 button specs are imported).",
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "2",
    minHeight: "11",
    paddingInline: "4",
    borderRadius: "md",
    fontFamily: "sans",
    fontWeight: "bold",
    cursor: "pointer",
    outline: "none",
    _focusVisible: {
      outline: "3px solid",
      outlineColor: "accessibility.focus-ring",
      outlineOffset: "2px",
    },
    _disabled: { opacity: "50", cursor: "not-allowed" },
  },
  variants: {
    visual: {
      solid: {
        bg: "ui.brand.main",
        color: "ui.brand.on-brand",
        _hover: { bg: "ui.brand.main-active" },
        _pressed: { bg: "ui.brand.main-pressed" },
      },
      outline: {
        borderWidth: "1",
        borderColor: "ui.brand.main",
        color: "ui.brand.main",
        _hover: { bg: "ui.brand-subtle.main" },
        _pressed: { bg: "ui.brand-subtle.main-active" },
      },
    },
    size: {
      sm: { fontSize: "sm", minHeight: "10", paddingInline: "3" },
      md: { fontSize: "base" },
    },
  },
  defaultVariants: { visual: "solid", size: "md" },
});
