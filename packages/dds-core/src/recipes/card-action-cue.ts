import { defineRecipe } from "@pandacss/dev";

export const cardActionCue = defineRecipe({
  className: "card-action-cue",
  description: "Round cue with an arrow that marks a card as actionable, in default and glass styles",
  jsx: ["CardActionCue"],
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: "0",
    borderRadius: "full",
    transitionProperty: "background-color",
    transitionDuration: "150ms",
  },
  variants: {
    type: {
      default: {
        bg: "ui.neutral-subtle-alpha.main",
        color: "ui.neutral-subtle-alpha.on-neutral-subtle",
        "&[data-hovered]": { bg: "bg.surface" },
      },
      glass: {
        layerStyle: "blur-ui.glass",
        bg: "ui.glass.main",
        color: "ui.glass.on-glass",
        "&[data-hovered]": { bg: "ui.glass.main-active" },
      },
    },
    size: {
      small: { boxSize: "9" },
      large: { boxSize: "11" },
    },
  },
  defaultVariants: { type: "default", size: "small" },
});
