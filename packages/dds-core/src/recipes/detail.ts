import { defineSlotRecipe } from "@pandacss/dev";

export const detail = defineSlotRecipe({
  className: "detail",
  description: "Label and value pair with a vertical separator on the left (DDS Detail, types Default and Highlight)",
  jsx: ["Detail"],
  slots: ["root", "content"],
  base: {
    root: {
      display: "flex",
      flexDirection: "row",
      gap: "6",
    },
    content: {
      display: "flex",
      flexDirection: "column",
      gap: "3",
      flex: "1",
      minWidth: "0",
    },
  },
});
