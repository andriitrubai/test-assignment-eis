import { defineSlotRecipe } from "@pandacss/dev";

export const emptyState = defineSlotRecipe({
  className: "empty-state",
  description: "Centered empty state with an illustration, a title and a message, in regular and compact sizes",
  jsx: ["EmptyState"],
  slots: ["root", "illustration", "text", "title", "description"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      width: "100%",
      maxWidth: "container.xl",
      minWidth: "0",
      marginInline: "auto",
      textAlign: "center",
    },
    illustration: {
      display: "flex",
      flexShrink: "0",
    },
    text: {
      display: "flex",
      flexDirection: "column",
      width: "100%",
    },
    title: {
      textWrap: "wrap",
    },
    description: {
      "& a": { color: "ui.neutral.main", textDecoration: "underline" },
    },
  },
  variants: {
    compact: {
      false: {
        root: { gap: "6" },
        text: { gap: "4" },
      },
      true: {
        root: { gap: "2" },
        text: { gap: "2" },
      },
    },
  },
  defaultVariants: { compact: false },
});
