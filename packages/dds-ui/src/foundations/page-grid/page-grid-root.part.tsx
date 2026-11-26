import { cx } from "@eis/dds-core/css";
import { pageGrid } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";

export const PageGridRoot = createComponent()({
  element: "div",
  Render: (Component, { className, ...props }) => <Component className={cx(pageGrid(), className)} {...props} />,
});

PageGridRoot.displayName = "PageGrid.Root";
