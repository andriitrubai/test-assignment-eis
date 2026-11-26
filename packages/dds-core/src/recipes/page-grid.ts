import { defineRecipe } from "@pandacss/dev";

export const pageGrid = defineRecipe({
  className: "page-grid",
  description: "Page grid from the Figma grid styles: Mobile, Tablet, Desktop, Desktop wide",
  jsx: ["PageGrid.Root"],
  base: {
    display: "grid",
    gridTemplateColumns: {
      base: "repeat(4, minmax(0, 1fr))",
      xs: "repeat(6, minmax(0, 1fr))",
      lg: "repeat(12, minmax(0, 1fr))",
    },
    maxWidth: { xl: "container.7xl" },
    marginInline: { xl: "auto" },
    columnGap: "grid.page.gap",
    paddingInline: "grid.page.margin",
  },
});
