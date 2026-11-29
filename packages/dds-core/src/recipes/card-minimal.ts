import { defineSlotRecipe } from "@pandacss/dev";

export const cardMinimal = defineSlotRecipe({
  className: "card-minimal",
  description:
    "Minimal card with a headline, an optional description and an action cue, in vertical and horizontal layouts",
  jsx: ["CardMinimal"],
  slots: ["root", "cue", "text", "headline", "description", "link"],
  base: {
    root: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      width: "100%",
      minWidth: "0",
      boxSizing: "border-box",
      paddingInline: "component.default.padding-x",
      paddingBottom: "6",
      borderRadius: "md",
      bg: "bg.surface",
      color: "fg.main",
      textDecoration: "none",
      outline: "none",
      transitionProperty: "background-color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
    },
    cue: {
      position: "absolute",
      top: "6",
      left: "component.default.padding-x",
    },
    text: {
      display: "flex",
      flexDirection: "column",
      minWidth: "0",
    },
    headline: {
      overflowWrap: "break-word",
      textWrap: "wrap",
    },
    description: {
      overflowWrap: "break-word",
    },
    link: {
      color: "inherit",
      textDecoration: "none",
      outline: "none",
      _after: { content: '""', position: "absolute", inset: "0", zIndex: 1 },
    },
  },
  variants: {
    layout: {
      vertical: {
        root: { paddingTop: "20" },
        text: { gap: "4" },
      },
      horizontal: {
        root: { paddingTop: "6" },
        text: { gap: "2", paddingLeft: "14" },
      },
    },
    interactive: {
      true: {
        root: {
          cursor: "pointer",
          _hover: { bg: "bg.surface-highlight" },
          "&:has(:focus-visible)": {
            outlineStyle: "solid",
            outlineWidth: "2",
            outlineColor: "accessibility.focus-ring",
            outlineOffset: "0.5",
          },
        },
      },
    },
  },
  defaultVariants: { layout: "vertical" },
  staticCss: [{ interactive: ["*"] }],
});
