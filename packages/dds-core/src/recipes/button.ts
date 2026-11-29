import { defineSlotRecipe } from "@pandacss/dev";

export const button = defineSlotRecipe({
  className: "button",
  description:
    "DDS 2.0 Button: four variants, four sizes, optional icons, icon-only and pending states, destructive tone for primary.",
  slots: ["root", "label", "icon", "spinner"],
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: "1",
      gap: "0",
      maxWidth: "container.md",
      whiteSpace: "normal",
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
      "&[data-pending]": { cursor: "progress" },
      "&[data-disabled]": { cursor: "not-allowed" },
    },
    label: {
      minWidth: "0",
      textAlign: "center",
    },
    icon: {
      display: "inline-flex",
      flexShrink: "0",
    },
    spinner: {
      flexShrink: "0",
    },
  },
  variants: {
    variant: {
      primary: {
        root: {
          bg: "ui.brand.main",
          color: "ui.brand.on-brand",
          _hover: { bg: "ui.brand.main-active" },
          _active: { bg: "ui.brand.main-pressed" },
          "&[data-disabled]": { bg: "disabled.bg", color: "disabled.fg" },
        },
      },
      secondary: {
        root: {
          bg: "ui.neutral-subtle-alpha.main",
          color: "ui.neutral-subtle-alpha.on-neutral-subtle",
          _hover: { bg: "ui.neutral-subtle-alpha.main-active" },
          _active: { bg: "ui.neutral-subtle-alpha.main-pressed" },
          "&[data-disabled]": { bg: "disabled.bg", color: "disabled.fg" },
        },
      },
      tertiary: {
        root: {
          bg: "transparent",
          color: "ui.neutral-subtle-alpha.on-neutral-subtle",
          _hover: { bg: "ui.neutral-subtle-alpha.main" },
          _active: { bg: "ui.neutral-subtle-alpha.main-active" },
          "&[data-disabled]": { bg: "transparent", color: "disabled.fg" },
        },
      },
      glass: {
        root: {
          layerStyle: "blur-ui.glass",
          bg: "ui.glass.main",
          color: "ui.glass.on-glass",
          _hover: { bg: "ui.glass.main-active" },
          _active: { bg: "ui.glass.main-pressed" },
          "&[data-disabled]": { bg: "disabled.bg", color: "disabled.fg" },
        },
      },
    },
    size: {
      xs: {
        root: { minHeight: "7", paddingBlock: "1", paddingInline: "1.5" },
        label: { paddingInline: "1" },
        icon: { boxSize: "4", "& > svg": { boxSize: "4" } },
        spinner: { boxSize: "4" },
      },
      sm: {
        root: { minHeight: "9", paddingBlock: "1", paddingInline: "3.5" },
        label: { paddingInline: "1.5" },
        icon: { boxSize: "5", "& > svg": { boxSize: "5" } },
        spinner: { boxSize: "4" },
      },
      md: {
        root: { minHeight: "11", paddingBlock: "1", paddingInline: "4" },
        label: { paddingInline: "1.5" },
        icon: { boxSize: "5", "& > svg": { boxSize: "5" } },
        spinner: { boxSize: "5" },
      },
      lg: {
        root: { minHeight: "16", paddingBlock: "1", paddingInline: "8" },
        label: { paddingInline: "2.5" },
        icon: { boxSize: "6", "& > svg": { boxSize: "6" } },
        spinner: { boxSize: "6" },
      },
    },
    iconOnly: {
      true: { root: { flexShrink: "0" } },
      false: {},
    },
    tone: {
      default: {},
      destructive: {},
    },
  },
  compoundVariants: [
    { variant: "tertiary", size: "xs", css: { root: { paddingInline: "1" } } },
    { variant: "tertiary", size: "sm", css: { root: { paddingInline: "1.5" } } },
    { variant: "tertiary", size: "md", css: { root: { paddingInline: "2" } } },
    { variant: "tertiary", size: "lg", css: { root: { paddingInline: "3" } } },
    {
      variant: "primary",
      tone: "destructive",
      css: {
        root: {
          bg: "error.main",
          color: "error.on-main",
          _hover: { bg: "error.main-active" },
          _active: { bg: "error.main-pressed" },
          "&[data-disabled]": { bg: "disabled.bg", color: "disabled.fg" },
        },
      },
    },
    { iconOnly: true, size: "xs", css: { root: { width: "7", paddingInline: "0" } } },
    { iconOnly: true, size: "sm", css: { root: { width: "9", paddingInline: "0" }, spinner: { boxSize: "5" } } },
    { iconOnly: true, size: "md", css: { root: { width: "11", paddingInline: "0" } } },
    { iconOnly: true, size: "lg", css: { root: { width: "16", paddingInline: "0" } } },
  ],
  defaultVariants: { variant: "primary", size: "md", iconOnly: false, tone: "default" },
  staticCss: [{ variant: ["*"], size: ["*"], tone: ["*"] }],
});
