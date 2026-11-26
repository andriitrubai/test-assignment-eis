import { cx } from "@eis/dds-core/css";
import { grid } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { GridRootOwnProps } from "./grid.types";

export const GridRoot = createComponent<GridRootOwnProps>()({
  element: "div",
  polymorphic: ["div", "section", "main", "header", "footer", "article", "aside", "nav", "ul", "ol"],
  Render: (Component, { columns, gap, className, ...props }) => (
    <Component className={cx(grid({ columns, gap }), className)} {...props} />
  ),
});

GridRoot.displayName = "Grid.Root";
