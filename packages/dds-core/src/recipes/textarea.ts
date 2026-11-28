import { defineSlotRecipe } from "@pandacss/dev";

export const textarea = defineSlotRecipe({
  className: "textarea",
  description:
    "Multi-line form field: label, field box of a fixed number of rows, supporting text, error message and skeleton.",
  jsx: ["Textarea"],
  slots: ["root", "label", "field", "description", "error", "errorIcon", "skeletonLabel"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "2",
      width: "100%",
      color: "fg.main",
      _disabled: { opacity: "50" },
    },
    label: {
      display: "flex",
    },
    field: {
      display: "block",
      width: "100%",
      paddingBlock: "2.5",
      paddingInline: "3",
      bg: "custom.form-element-bg",
      borderWidth: "1",
      borderStyle: "solid",
      borderColor: "custom.form-element-border",
      borderRadius: "sm",
      outline: "none",
      appearance: "none",
      resize: "none",
      overflowY: "auto",
      textStyle: "text.base",
      color: "custom.form-element-text",
      transitionProperty: "border-color, box-shadow",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      _placeholder: { color: "custom.form-element-placeholder", fontStyle: "italic", opacity: "1" },
      _hover: { borderColor: "custom.form-element-border-hover" },
      _focus: { borderColor: "ui.brand.main", boxShadow: "focus.forms", transitionDuration: "50ms" },
      _invalid: { borderColor: "custom.form-element-border-error" },
      _disabled: { cursor: "not-allowed" },
    },
    description: {
      display: "flex",
    },
    error: {
      display: "flex",
      flexDirection: "row",
      gap: "2",
      color: "error.main",
    },
    errorIcon: {
      display: "flex",
      alignItems: "center",
      paddingBlock: "0.5",
    },
    skeletonLabel: {
      display: "block",
      width: "[141px]",
      height: "4",
      marginBlock: "0.5",
      bg: "other.skeleton",
      borderRadius: "sm",
    },
  },
  variants: {
    rows: {
      "1": { field: { height: "11" } },
      "2": { field: { height: "[68px]" } },
      "5": { field: { height: "[140px]" } },
      "8": { field: { height: "[212px]" } },
    },
    resizable: {
      true: { field: { resize: "vertical" } },
    },
    skeleton: {
      true: {
        field: {
          bg: "other.skeleton",
          borderColor: "transparent",
          _hover: { borderColor: "transparent" },
        },
      },
    },
  },
  defaultVariants: { rows: "5", resizable: false, skeleton: false },
  staticCss: [{ rows: ["*"], resizable: ["*"], skeleton: ["*"] }],
});
