import { defineRecipe } from "@pandacss/dev";

const columnLines = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

const spans = Object.fromEntries(columnLines.map((line) => [line, { gridColumnEnd: `span ${line}` }]));

const starts = Object.fromEntries(columnLines.map((line) => [line, { gridColumnStart: `${line}` }]));

export const gridItem = defineRecipe({
  className: "grid-item",
  description: "Cell of the page grid and the content grid: column start line and span",
  jsx: ["Grid.Item", "PageGrid.Item"],
  base: {
    minWidth: "0",
  },
  variants: {
    start: {
      ...starts,
      auto: { gridColumnStart: "auto" },
    },
    span: {
      ...spans,
      full: { gridColumnStart: "1", gridColumnEnd: "-1" },
    },
  },
});
