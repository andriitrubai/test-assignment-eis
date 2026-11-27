import { defineSlotRecipe } from "@pandacss/dev";

export const pagination = defineSlotRecipe({
  className: "pagination",
  description:
    "Pagination: previous and next buttons around the page items with an ellipsis. Default is compact with icon-only buttons, full-width spreads the labelled buttons to the edges.",
  slots: ["root", "side", "compact", "full", "list", "item", "ellipsis"],
  base: {
    root: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      gap: "2",
    },
    side: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
    },
    list: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      gap: "2",
      margin: "0",
      padding: "0",
      listStyle: "none",
    },
    item: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minWidth: "11",
      height: "11",
      padding: "2",
      borderRadius: "full",
      color: "ui.neutral.main",
      bg: "transparent",
      cursor: "pointer",
      userSelect: "none",
      outline: "none",
      transitionProperty: "background-color, color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      _focusVisible: {
        outlineStyle: "solid",
        outlineWidth: "2",
        outlineColor: "accessibility.focus-ring",
        outlineOffset: "0.5",
      },
      "&:not([aria-current=page])": {
        _hover: { bg: "ui.neutral-subtle-alpha.main", color: "ui.neutral.main-active" },
        _active: {
          bg: "ui.neutral-subtle-alpha.main-active",
          color: "ui.neutral.main-active",
          transitionDuration: "50ms",
        },
      },
      "&[aria-current=page]": {
        bg: "ui.brand.main",
        color: "ui.brand.on-brand",
        cursor: "default",
      },
    },
    ellipsis: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minWidth: "11",
      height: "11",
      padding: "2",
      color: "ui.neutral.main",
    },
  },
  variants: {
    type: {
      default: {
        root: { justifyContent: "center", width: "fit-content" },
        compact: { display: "flex" },
        full: { display: "none" },
      },
      "full-width": {
        root: { width: "100%" },
        side: { flex: "1", minWidth: "0", "&:last-child": { justifyContent: "flex-end" } },
        compact: { display: "none" },
        full: { display: "flex" },
      },
    },
  },
  defaultVariants: { type: "default" },
});
