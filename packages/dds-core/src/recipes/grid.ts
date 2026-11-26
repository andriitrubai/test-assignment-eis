import { defineRecipe } from "@pandacss/dev";

export const grid = defineRecipe({
  className: "grid",
  description: "Content grid from the Figma container grid styles",
  jsx: ["Grid.Root"],
  base: {
    display: "grid",
  },
  variants: {
    columns: {
      2: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
      3: { gridTemplateColumns: "repeat(3, minmax(0, 1fr))" },
      4: { gridTemplateColumns: "repeat(4, minmax(0, 1fr))" },
      6: { gridTemplateColumns: "repeat(6, minmax(0, 1fr))" },
      12: { gridTemplateColumns: "repeat(12, minmax(0, 1fr))" },
    },
    gap: {
      xs: { gap: "grid.gap.xs" },
      sm: { gap: "grid.gap.sm" },
      md: { gap: "grid.gap.md" },
      lg: { gap: "grid.gap.lg" },
    },
  },
});
