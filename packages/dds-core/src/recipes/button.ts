import { defineRecipe } from "@pandacss/dev";

export const button = defineRecipe({
  className: "button",
  description: "Action button (placeholder until DDS 2.0 button specs are imported).",
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "2",
    minHeight: "control.md",
    paddingInline: "4",
    borderRadius: "md",
    fontFamily: "body",
    fontWeight: "bold",
    cursor: "pointer",
    outline: "none",
    "&[data-focus-visible]": { outline: "3px solid", outlineColor: "focusRing", outlineOffset: "2px" },
    "&[data-disabled]": { opacity: "0.5", cursor: "not-allowed" },
  },
  variants: {
    visual: {
      solid: {
        bg: "accent",
        color: "fg.onAccent",
        "&[data-hovered]": { bg: "accent.hover" },
        "&[data-pressed]": { bg: "accent.hover" },
      },
      outline: {
        borderWidth: "1px",
        borderColor: "accent",
        color: "accent",
        "&[data-hovered]": { bg: "bg.subtle" },
        "&[data-pressed]": { bg: "bg.subtle" },
      },
    },
    size: {
      sm: { fontSize: "sm", minHeight: "control.sm", paddingInline: "3" },
      md: { fontSize: "md" },
    },
  },
  defaultVariants: { visual: "solid", size: "md" },
});
