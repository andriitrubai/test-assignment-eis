import { defineSlotRecipe } from "@pandacss/dev";

export const input = defineSlotRecipe({
  className: "input",
  description:
    "Form input: label, field box with left and right add-ons, supporting text, error message and skeleton. Add-ons hold icons, text, buttons and separators beside the field.",
  jsx: ["Input.Root", "Input.Addon"],
  slots: ["root", "label", "field", "control", "addons", "description", "error", "errorIcon", "skeletonLabel", "addon"],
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
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      gap: "2",
      paddingInline: "3",
      bg: "custom.form-element-bg",
      borderWidth: "1",
      borderStyle: "solid",
      borderColor: "custom.form-element-border",
      borderRadius: "sm",
      transitionProperty: "border-color, box-shadow",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      _hover: { borderColor: "custom.form-element-border-hover" },
      _focusWithin: { borderColor: "ui.brand.main", boxShadow: "focus.forms", transitionDuration: "50ms" },
      _invalid: { borderColor: "custom.form-element-border-error" },
    },
    control: {
      flex: "1",
      minWidth: "0",
      padding: "0",
      border: "none",
      bg: "transparent",
      outline: "none",
      appearance: "none",
      textStyle: "text.base",
      color: "custom.form-element-text",
      textOverflow: "ellipsis",
      _placeholder: { color: "custom.form-element-placeholder", fontStyle: "italic", opacity: "1" },
      _disabled: { cursor: "not-allowed" },
      "&::-webkit-search-cancel-button": { appearance: "none" },
    },
    addons: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      flexShrink: "0",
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
    addon: {
      display: "inline-flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: "0",
      gap: "2",
      color: "custom.form-element-text",
    },
  },
  variants: {
    size: {
      md: { field: { height: "11", paddingBlock: "2" } },
      sm: { field: { height: "9", paddingBlock: "1" } },
    },
    side: {
      left: { addons: { gap: "2" } },
      right: { addons: { gap: "1" } },
    },
    search: {
      true: {
        field: {
          "&:has(input[data-focus-visible])": {
            outlineStyle: "solid",
            outlineWidth: "2",
            outlineColor: "accessibility.focus-ring",
            outlineOffset: "0.5",
          },
        },
      },
      false: {},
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
  defaultVariants: { size: "md", skeleton: false, search: false },
  staticCss: [{ skeleton: ["*"], search: ["*"] }],
});
