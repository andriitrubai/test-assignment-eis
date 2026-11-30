import { defineSlotRecipe } from "@pandacss/dev";

const selected = "&:is([aria-current]:not([aria-current=false]), [data-selected])";

export const navbarMenuItem = defineSlotRecipe({
  className: "navbar-menu-item",
  description:
    "Navbar menu item: a link or a megamenu trigger with optional leading, trailing or only icon, selected indicator, in the main menu or the top bar.",
  slots: ["root", "label", "icon", "chevron", "indicator"],
  base: {
    root: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: "0",
      gap: "0",
      paddingBlock: "3",
      paddingInline: "2",
      color: "fg.main",
      textDecoration: "none",
      cursor: "pointer",
      userSelect: "none",
      outline: "none",
      transitionProperty: "color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      _hover: { color: "ui.brand.main" },
      _active: { color: "ui.brand.main-active", transitionDuration: "50ms" },
      _focusVisible: {
        outlineStyle: "solid",
        outlineWidth: "2",
        outlineColor: "accessibility.focus-ring",
        outlineOffset: "0.5",
      },
    },
    label: {
      display: "inline-flex",
      alignItems: "center",
      paddingInline: "1.5",
      whiteSpace: "nowrap",
    },
    icon: {
      display: "inline-flex",
      flexShrink: "0",
      boxSize: "4.5",
      "& > svg": { boxSize: "4.5" },
    },
    chevron: {
      display: "inline-flex",
      flexShrink: "0",
      color: "fg.main",
    },
    indicator: {
      display: "none",
      position: "absolute",
      insetInline: "0",
      height: "0.5",
      borderRadius: "full",
      pointerEvents: "none",
      ":is([aria-current]:not([aria-current=false]), [data-selected]) > &": { display: "block" },
    },
  },
  variants: {
    placement: {
      default: {
        root: {
          [selected]: { color: "ui.brand.main" },
        },
        chevron: {
          ":is([aria-current]:not([aria-current=false]), [data-selected]) > &": { color: "ui.brand.main" },
        },
        indicator: {
          bottom: "-1.5",
          bg: "ui.brand.main",
        },
      },
      "top-menu-bar": {
        root: {
          flexShrink: "1",
          minWidth: "0",
          paddingInline: "1.5",
          [selected]: { color: "fg.main" },
        },
        label: {
          whiteSpace: "normal",
          textAlign: "center",
        },
        indicator: {
          bottom: "0",
          bg: "fg.main",
        },
      },
    },
    iconOnly: {
      true: { icon: { boxSize: "5", "& > svg": { boxSize: "5" } } },
      false: {},
    },
  },
  compoundVariants: [
    {
      placement: "top-menu-bar",
      iconOnly: true,
      css: { root: { paddingInline: "2" } },
    },
  ],
  defaultVariants: { placement: "default", iconOnly: false },
  staticCss: [{ placement: ["*"], iconOnly: ["*"] }],
});
