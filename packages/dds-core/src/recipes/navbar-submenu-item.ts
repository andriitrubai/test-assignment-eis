import { defineSlotRecipe } from "@pandacss/dev";

export const navbarSubmenuItem = defineSlotRecipe({
  className: "navbar-submenu-item",
  description:
    "Navbar megamenu link: bold one-line title with a trailing arrow and an optional description below. The link covers the whole item.",
  slots: ["root", "link", "label", "icon", "description"],
  base: {
    root: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: "2",
      width: "100%",
    },
    link: {
      display: "flex",
      alignItems: "center",
      gap: "1",
      maxWidth: "container.md",
      color: "ui.neutral.main",
      textDecoration: "none",
      cursor: "pointer",
      outline: "none",
      transitionProperty: "color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      _before: {
        content: '""',
        position: "absolute",
        inset: "0",
      },
      _hover: { color: "ui.brand.main" },
      _active: { color: "ui.brand.main-pressed", transitionDuration: "50ms" },
      _focusVisible: {
        _before: {
          outlineStyle: "solid",
          outlineWidth: "2",
          outlineColor: "accessibility.focus-ring",
          outlineOffset: "0.5",
        },
      },
    },
    label: {
      minWidth: "0",
    },
    icon: {
      display: "inline-flex",
      flexShrink: "0",
    },
    description: {
      width: "100%",
    },
  },
});
