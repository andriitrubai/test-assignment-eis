import { defineSlotRecipe } from "@pandacss/dev";

export const alert = defineSlotRecipe({
  className: "alert",
  description:
    "Inline note with an icon and rich text on a highlighted surface. Built from the local info card of the service page; DDS has no alert set yet.",
  jsx: ["Alert"],
  slots: ["root", "icon", "content"],
  base: {
    root: {
      display: "flex",
      flexDirection: "row",
      alignItems: { base: "flex-start", lg: "center" },
      gap: "4",
      paddingBlock: { base: "5", lg: "2" },
      paddingInline: "5",
      borderRadius: "md",
      overflow: "hidden",
    },
    icon: {
      display: "inline-flex",
      flexShrink: "0",
      color: "fg.main",
    },
    content: {
      flex: "1",
      minWidth: "0",
      textStyle: "text.lg",
      color: "fg.muted",
    },
  },
  variants: {
    tone: {
      info: { root: { bg: "bg.surface-highlight" } },
    },
  },
  defaultVariants: { tone: "info" },
});
