import { cx } from "@eis/dds-core/css";
import { gridItem } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { GridItemOwnProps } from "./grid.types";

export const GridItem = createComponent<GridItemOwnProps>()({
  element: "div",
  polymorphic: ["div", "li", "article", "section", "aside"],
  Render: (Component, { span, start, className, ...props }) => (
    <Component className={cx(gridItem({ span, start }), className)} {...props} />
  ),
});

GridItem.displayName = "Grid.Item";
