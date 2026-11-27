import { defineSlotRecipe } from "@pandacss/dev";

export const tag = defineSlotRecipe({
  className: "tag",
  description: "Tag that highlights a status or category, in light and strong styles, with optional icons",
  jsx: ["Tag"],
  slots: ["root", "label", "icon"],
  base: {
    root: {
      display: "inline-flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: "0",
      gap: "0.5",
      borderRadius: "full",
      whiteSpace: "nowrap",
    },
    label: {
      maxWidth: "container.xs",
      paddingInline: "0.5",
    },
    icon: {
      display: "inline-flex",
      flexShrink: "0",
    },
  },
  variants: {
    tone: {
      neutral: {},
      brand: {},
      error: {},
      success: {},
      info: {},
    },
    variant: {
      light: {},
      strong: { root: { overflow: "hidden" } },
    },
    size: {
      md: { root: { height: "6", paddingBlock: "0.5", paddingInline: "1.5" } },
      sm: { root: { height: "5", paddingBlock: "0", paddingInline: "1" } },
    },
  },
  compoundVariants: [
    {
      tone: "neutral",
      variant: "light",
      css: { root: { bg: "ui.neutral-subtle-alpha.main", color: "ui.neutral-subtle-alpha.on-neutral-subtle" } },
    },
    {
      tone: "brand",
      variant: "light",
      css: { root: { bg: "ui.brand-subtle.main", color: "ui.brand-subtle.on-brand-subtle" } },
    },
    {
      tone: "brand",
      variant: "strong",
      css: { root: { bg: "ui.brand.main", color: "ui.brand.on-brand" } },
    },
    {
      tone: "success",
      variant: "light",
      css: { root: { bg: "success.subtle", color: "success.on-subtle" } },
    },
    {
      tone: "success",
      variant: "strong",
      css: { root: { bg: "success.main", color: "ui.brand.on-brand" } },
    },
    {
      tone: "error",
      variant: "light",
      css: { root: { bg: "error.subtle", color: "error.on-subtle" } },
    },
    {
      tone: "error",
      variant: "strong",
      css: { root: { bg: "error.main", color: "ui.brand.on-brand" } },
    },
    {
      tone: "info",
      variant: "light",
      css: { root: { bg: "info.subtle", color: "info.on-subtle" } },
    },
    {
      tone: "info",
      variant: "strong",
      css: {
        root: {
          bg: "info.main",
          color: "ui.brand.on-brand",
          outlineWidth: "1",
          outlineStyle: "solid",
          outlineColor: "info.subtle",
          outlineOffset: "-px",
        },
      },
    },
  ],
  defaultVariants: { tone: "neutral", variant: "light", size: "md" },
});
