import { defineSlotRecipe } from "@pandacss/dev";

export const navbarSearch = defineSlotRecipe({
  className: "navbar-search",
  description:
    "Navbar search panel: a search field with a leading icon on desktop, a clear button and a submit button that is a labelled button on desktop and an icon button below it.",
  slots: ["root", "field", "group", "icon", "input", "submit", "submitIcon"],
  base: {
    root: {
      display: "flex",
      alignItems: "center",
      gap: { base: "1", lg: "4" },
      width: "100%",
      maxWidth: "layout.content-max-width.extended",
      paddingBlock: "6",
      paddingInline: { base: "4", lg: "8" },
      bg: "ui.popover.main",
      borderRadius: "md",
    },
    field: {
      display: "flex",
      alignItems: "center",
      gap: "8",
      flex: "1",
      minWidth: "0",
    },
    group: {
      display: "flex",
      alignItems: "center",
      gap: "6",
      flex: "1",
      minWidth: "0",
      borderRadius: "sm",
      "&:has(input[data-focus-visible])": {
        outlineStyle: "solid",
        outlineWidth: "2",
        outlineColor: "accessibility.focus-ring",
        outlineOffset: "0.5",
      },
    },
    icon: {
      display: { base: "none", lg: "inline-flex" },
      flexShrink: "0",
      color: "fg.main",
    },
    input: {
      flex: "1",
      minWidth: "0",
      padding: "0",
      border: "none",
      bg: "transparent",
      outline: "none",
      appearance: "none",
      textStyle: "heading.sm",
      color: "custom.form-element-text",
      _placeholder: { color: "custom.form-element-placeholder", opacity: "1" },
      "&::-webkit-search-cancel-button": { appearance: "none" },
    },
    submit: {
      display: { base: "none", lg: "inline-flex" },
    },
    submitIcon: {
      display: { base: "inline-flex", lg: "none" },
    },
  },
});
