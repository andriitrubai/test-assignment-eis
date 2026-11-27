import { defineSlotRecipe } from "@pandacss/dev";

export const emptyStateFiles = defineSlotRecipe({
  className: "empty-state-files",
  description: "Files illustration of the empty state, drawn with the illustration and brand accent colours",
  jsx: ["EmptyState.Files"],
  slots: ["root", "dark", "islands", "bogs", "beaches", "highlight", "main"],
  base: {
    root: { display: "block", flexShrink: "0" },
    dark: { fill: "illustrations.dark" },
    islands: { fill: "brand.islands.accent" },
    bogs: { fill: "brand.bogs.accent" },
    beaches: { fill: "brand.beaches.accent" },
    highlight: { fill: "illustrations.highlight" },
    main: { fill: "illustrations.main" },
  },
});
