import { cx } from "@eis/dds-core/css";
import { pageGrid } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { PageGridRootProps } from "./page-grid.types";

export const PageGridRoot = createComponent<PageGridRootProps>()({
  element: "div",
  Render: (Component, { className, ...props }) => <Component className={cx(pageGrid(), className)} {...props} />,
});

PageGridRoot.displayName = "PageGrid.Root";
