import { defineSlotRecipe } from "@pandacss/dev";

export const checkboxGroup = defineSlotRecipe({
  className: "checkbox-group",
  description: "Checkbox group: label, list of checkboxes, supporting text and error message.",
  slots: ["root", "label", "list", "description", "error", "errorIcon"],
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
    list: {
      display: "flex",
      flexDirection: "column",
      gap: "4",
      paddingBlock: "2",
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
  },
});
