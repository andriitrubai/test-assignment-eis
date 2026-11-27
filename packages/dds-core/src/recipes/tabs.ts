import { defineSlotRecipe } from "@pandacss/dev";

export const tabs = defineSlotRecipe({
  className: "tabs",
  description: "DDS 2.0 Tabs - pills: a pill tab bar with tab panels.",
  slots: ["root", "list", "tab", "label", "panel"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
    },
    list: {
      display: "flex",
    },
    tab: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: "0",
      height: "11",
      maxWidth: "container.md",
      paddingInline: "4",
      borderRadius: "full",
      bg: "transparent",
      color: "ui.neutral-subtle-alpha.on-neutral-subtle",
      cursor: "pointer",
      userSelect: "none",
      outline: "none",
      transitionProperty: "background-color, color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      "&:not([data-selected])": {
        _hover: { bg: "ui.neutral-subtle-alpha.main" },
        _active: { bg: "ui.neutral-subtle-alpha.main-pressed", transitionDuration: "50ms" },
      },
      _selected: {
        bg: "ui.brand.main",
        color: "ui.brand.on-brand",
        cursor: "default",
      },
      _focusVisible: {
        outlineStyle: "solid",
        outlineWidth: "2",
        outlineColor: "accessibility.focus-ring",
        outlineOffset: "0.5",
      },
    },
    label: {
      minWidth: "0",
      paddingInline: "1.5",
    },
    panel: {
      outline: "none",
    },
  },
});
