import { defineRecipe } from "@pandacss/dev";

const columnLines = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

const spans = Object.fromEntries(
  columnLines.map((line) => [line, { gridColumnStart: "auto", gridColumnEnd: `span ${line}` }]),
);

const starts = Object.fromEntries(columnLines.map((line) => [line, { gridColumnStart: `${line}` }]));

export const gridItem = defineRecipe({
  className: "grid-item",
  description: "Cell of the page grid and the content grid: column span and start line",
  jsx: ["Grid.Item", "PageGrid.Item"],
  base: {
    minWidth: "0",
  },
  variants: {
    span: {
      ...spans,
      full: { gridColumnStart: "1", gridColumnEnd: "-1" },
    },
    start: starts,
  },
});
