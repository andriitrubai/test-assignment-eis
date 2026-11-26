import { defineSlotRecipe } from "@pandacss/dev";

export const navbarMobileMenu = defineSlotRecipe({
  className: "navbar-mobile-menu",
  description:
    "Navbar mobile menu panel: the level 1 list or an open level 2 section at the top and, on level 1, a footer with the language selector and actions at the bottom.",
  slots: ["root", "list", "section", "footer"],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "6",
      width: "100%",
      height: "100%",
      paddingInline: "4",
      paddingBottom: "4",
      bg: "bg.surface",
      borderRadius: "md",
      overflow: "hidden",
    },
    list: {
      display: "flex",
      flexDirection: "column",
      flex: "1",
    },
    section: {
      display: "flex",
      flexDirection: "column",
      flex: "1",
    },
    footer: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "4",
      paddingTop: "6",
    },
  },
});
