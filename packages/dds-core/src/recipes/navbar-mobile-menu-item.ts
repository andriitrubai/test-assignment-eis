import { defineSlotRecipe } from "@pandacss/dev";

export const navbarMobileMenuItem = defineSlotRecipe({
  className: "navbar-mobile-menu-item",
  description:
    "Mobile menu row: a level 1 or level 2 link or section trigger with an arrow cue, or the back button of a section, over a dashed separator.",
  slots: ["root", "control", "label", "cue", "separator"],
  base: {
    root: {
      position: "relative",
      width: "100%",
    },
    control: {
      display: "grid",
      alignItems: "center",
      columnGap: "2",
      width: "100%",
      paddingBlock: "3.5",
      color: "fg.main",
      textAlign: "start",
      textDecoration: "none",
      cursor: "pointer",
      userSelect: "none",
      outline: "none",
      transitionProperty: "color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      _hover: { color: "ui.brand.main" },
      _active: { color: "ui.brand.main-pressed", transitionDuration: "50ms" },
      _focusVisible: {
        outlineStyle: "solid",
        outlineWidth: "2",
        outlineColor: "accessibility.focus-ring",
        outlineOffset: "0.5",
      },
    },
    label: {
      display: "flex",
      alignItems: "center",
      minWidth: "0",
      minHeight: "9",
    },
    cue: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      boxSize: "9",
      flexShrink: "0",
      borderRadius: "full",
    },
    separator: {
      position: "absolute",
      insetInline: "0",
      bottom: "0",
    },
  },
  variants: {
    type: {
      level1: {
        control: { gridTemplateColumns: "minmax(0, 1fr) auto" },
      },
      level2: {
        control: { gridTemplateColumns: "minmax(0, 1fr) auto" },
      },
      back: {
        control: { gridTemplateColumns: "token(sizes.9) minmax(0, 1fr) token(sizes.9)" },
        label: { justifyContent: "center", textAlign: "center" },
        cue: {
          bg: "ui.neutral-subtle-alpha.main",
          color: "ui.neutral-subtle-alpha.on-neutral-subtle",
          transitionProperty: "background-color",
          transitionDuration: "150ms",
          transitionTimingFunction: "ease-in-out",
          "[data-hovered] > &": { bg: "ui.neutral-subtle-alpha.main-active" },
          "[data-pressed] > &": { bg: "ui.neutral-subtle-alpha.main-pressed", transitionDuration: "50ms" },
        },
      },
    },
  },
  defaultVariants: { type: "level1" },
});
