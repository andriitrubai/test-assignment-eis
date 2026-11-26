import { defineSlotRecipe } from "@pandacss/dev";

export const navbarMegamenu = defineSlotRecipe({
  className: "navbar-megamenu",
  description:
    "Navbar megamenu card: an intro column with title, description, action and footer note, and columns of submenu links behind dashed separators.",
  slots: ["root", "intro", "introCard", "introText", "introFooter", "column", "columnSeparator", "columnList"],
  base: {
    root: {
      display: "grid",
      gridAutoFlow: "column",
      gridAutoColumns: "minmax(0, 1fr)",
      gap: "layout.stack-gap.md",
      width: "100%",
      maxWidth: "layout.content-max-width.extended",
      padding: "8",
      bg: "ui.popover.main",
      borderRadius: "lg",
    },
    intro: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      minWidth: "0",
      paddingInlineEnd: "8",
    },
    introCard: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "6",
    },
    introText: {
      display: "flex",
      flexDirection: "column",
      gap: "2",
      width: "100%",
    },
    introFooter: {
      paddingTop: "8",
    },
    column: {
      display: "flex",
      gap: "8",
      minWidth: "0",
    },
    columnSeparator: {
      display: "flex",
      alignSelf: "stretch",
    },
    columnList: {
      display: "flex",
      flexDirection: "column",
      gap: "8",
      flex: "1",
      minWidth: "0",
    },
  },
});
