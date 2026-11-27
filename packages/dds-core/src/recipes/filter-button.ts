import { defineSlotRecipe } from "@pandacss/dev";

export const filterButton = defineSlotRecipe({
  className: "filter-button",
  description: "Pill trigger that opens filters, with a label and a chevron, in default and glass styles",
  jsx: ["FilterButton"],
  slots: ["root", "label", "chevron"],
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: "0",
      gap: "0",
      maxWidth: "container.md",
      borderRadius: "full",
      cursor: "pointer",
      userSelect: "none",
      outline: "none",
      transitionProperty: "background-color, color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      _active: { transitionDuration: "50ms" },
      _focusVisible: {
        outlineStyle: "solid",
        outlineWidth: "2",
        outlineColor: "accessibility.focus-ring",
        outlineOffset: "0.5",
      },
      "&[data-disabled]": { cursor: "not-allowed" },
    },
    label: {
      minWidth: "0",
      paddingInline: "1",
    },
    chevron: {
      flexShrink: "0",
    },
  },
  variants: {
    glass: {
      false: {
        root: {
          bg: "ui.neutral-subtle-alpha.main",
          color: "ui.neutral-subtle-alpha.on-neutral-subtle",
          _hover: { bg: "ui.neutral-subtle-alpha.main-active" },
          _active: { bg: "ui.neutral-subtle-alpha.main-pressed" },
          _focusVisible: { bg: "ui.neutral-subtle-alpha.main-pressed" },
          "&:is([data-open], [aria-expanded=true])": {
            bg: "ui.neutral-subtle-alpha.main",
            color: "ui.brand-subtle.on-brand-subtle",
          },
          "&[data-disabled]": { bg: "disabled.bg", color: "disabled.fg" },
        },
      },
      true: {
        root: {
          layerStyle: "blur-ui.glass",
          bg: "ui.glass.main",
          color: "ui.glass.on-glass",
          _hover: { bg: "ui.glass.main-active" },
          _active: { bg: "ui.glass.main-pressed" },
          _focusVisible: { bg: "ui.glass.main-pressed" },
          "&:is([data-open], [aria-expanded=true])": { bg: "ui.glass.main", color: "ui.brand-subtle.on-brand-subtle" },
          "&[data-disabled]": { bg: "ui.glass.main", color: "disabled.fg" },
        },
      },
    },
    size: {
      sm: {
        root: { height: "9", paddingBlock: "2", paddingInline: "3" },
      },
      md: {
        root: { height: "11", paddingBlock: "2.5", paddingInline: "3.5" },
      },
    },
  },
  defaultVariants: { glass: false, size: "md" },
});
