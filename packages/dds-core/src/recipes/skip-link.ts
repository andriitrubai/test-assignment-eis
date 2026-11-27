import { defineRecipe } from "@pandacss/dev";

export const skipLink = defineRecipe({
  className: "skip-link",
  description: "Skip link to the main content, visually hidden until it receives focus",
  jsx: ["SkipLink"],
  base: {
    position: "fixed",
    top: "4",
    insetInlineStart: "4",
    zIndex: 2,
    paddingBlock: "3",
    paddingInline: "4",
    borderRadius: "md",
    bg: "bg.surface",
    color: "ui.brand.main",
    textStyle: "text.base",
    fontWeight: "bold",
    textDecoration: "underline",
    outline: "none",
    _focusVisible: {
      outlineStyle: "solid",
      outlineWidth: "2",
      outlineColor: "accessibility.focus-ring",
      outlineOffset: "0.5",
    },
    "&:not(:focus)": { srOnly: true },
  },
});
