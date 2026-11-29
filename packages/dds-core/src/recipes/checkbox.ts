import { defineSlotRecipe } from "@pandacss/dev";

const control = "[data-checkbox-control]";
const filled = `${control}:is([data-selected], [data-indeterminate])`;
const disabled = `${control}[data-disabled]:not([data-group-disabled])`;

export const checkbox = defineSlotRecipe({
  className: "checkbox",
  description:
    "Checkbox: a 20px box with check and mixed marks, an optional label, description and error message. Without a label it renders the box only.",
  slots: ["root", "control", "align", "box", "fill", "icon", "content", "description", "error", "errorIcon"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "1",
      color: "fg.main",
    },
    control: {
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      gap: "3",
      cursor: "pointer",
      "&[data-disabled]": { cursor: "not-allowed" },
    },
    align: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      flexShrink: "0",
    },
    box: {
      display: "grid",
      placeItems: "center",
      boxSize: "5",
    },
    fill: {
      gridArea: "1 / 1",
      boxSize: "4.5",
      bg: "bg.surface",
      borderWidth: "2",
      borderStyle: "solid",
      borderColor: "custom.form-element-border",
      borderRadius: "xs",
      transitionProperty: "background-color, border-color, box-shadow",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      [`${control}[data-hovered] &`]: { borderColor: "custom.form-element-border-strong" },
      [`${control}[data-focus-visible] &`]: { boxShadow: "focus.forms-strong" },
      [`${control}[data-pressed] &`]: {
        borderColor: "ui.brand.main-pressed",
        boxShadow: "focus.forms-strong",
        transitionDuration: "50ms",
      },
      [`${control}[data-invalid] &`]: { borderColor: "custom.form-element-border-error" },
      [`${filled} &`]: { bg: "ui.brand.main", borderColor: "ui.brand.main" },
      [`${filled}[data-hovered] &`]: { bg: "ui.brand.main-active", borderColor: "ui.brand.main-active" },
      [`${filled}[data-pressed] &`]: { bg: "ui.brand.main-pressed", borderColor: "ui.brand.main-pressed" },
      [`${disabled} &`]: { bg: "disabled.bg", borderColor: "transparent", boxShadow: "none" },
    },
    icon: {
      gridArea: "1 / 1",
      color: "ui.brand.on-brand",
      "& path": { vectorEffect: "non-scaling-stroke", strokeWidth: "icon.20" },
      [`${disabled} &`]: { color: "disabled.fg" },
    },
    content: {
      flex: "1",
      minWidth: "0",
    },
    description: {
      display: "flex",
      paddingInlineStart: "8",
    },
    error: {
      display: "flex",
      flexDirection: "row",
      gap: "2",
      paddingInlineStart: "8",
      color: "error.main",
    },
    errorIcon: {
      display: "flex",
      alignItems: "center",
      paddingBlock: "0.5",
    },
  },
  variants: {
    labelled: {
      true: {
        root: { width: "100%" },
        align: { height: "6" },
      },
      false: {
        root: { display: "inline-flex" },
      },
    },
  },
  defaultVariants: { labelled: true },
  staticCss: [{ labelled: ["*"] }],
});
