import { defineSlotRecipe } from "@pandacss/dev";

export const link = defineSlotRecipe({
  className: "link",
  description:
    "Standalone link: bold brand text in two sizes with one optional icon at the start or the end. Without an icon it is underlined at rest, with an icon it is underlined on hover and press.",
  jsx: ["Link"],
  slots: ["root", "label", "icon"],
  base: {
    root: {
      display: "inline-flex",
      flexDirection: "row",
      alignItems: "center",
      gap: "1",
      maxWidth: "container.md",
      padding: "0",
      border: "none",
      bg: "transparent",
      color: "ui.brand.main",
      textDecoration: "none",
      cursor: "pointer",
      outline: "none",
      transitionProperty: "color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      _active: { color: "ui.brand.main-pressed" },
      _focusVisible: {
        borderRadius: "xs",
        outlineStyle: "solid",
        outlineWidth: "2",
        outlineColor: "accessibility.focus-ring",
        outlineOffset: "0.5",
      },
      "&[data-disabled]": { cursor: "not-allowed" },
    },
    label: {
      minWidth: "0",
      overflowWrap: "anywhere",
      textDecorationThickness: "[0.1em]",
      textUnderlineOffset: "[{spacing.0.5}]",
    },
    icon: {
      display: "inline-flex",
      flexShrink: "0",
    },
  },
  variants: {
    size: {
      md: { label: { textStyle: "text.base.bold" } },
      sm: { label: { textStyle: "text.sm.bold" } },
    },
    withIcon: {
      false: {
        label: {
          textDecorationLine: "underline",
          "[data-hovered] > &, [data-pressed] > &, [data-focus-visible] > &": { textDecorationLine: "none" },
        },
      },
      true: {
        label: {
          "[data-hovered] > &, [data-pressed] > &": { textDecorationLine: "underline" },
        },
      },
    },
  },
  defaultVariants: { size: "md", withIcon: false },
  staticCss: [{ withIcon: ["*"] }],
});
