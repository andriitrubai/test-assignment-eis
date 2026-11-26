import { cx } from "@eis/dds-core/css";
import { gridItem } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { PageGridItemProps } from "./page-grid.types";

export const PageGridItem = createComponent<PageGridItemProps>()({
  element: "div",
  Render: (Component, { span, start, className, ...props }) => (
    <Component className={cx(gridItem({ span, start }), className)} {...props} />
  ),
});

PageGridItem.displayName = "PageGrid.Item";
