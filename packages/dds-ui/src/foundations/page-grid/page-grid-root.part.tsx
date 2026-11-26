import { cx } from "@eis/dds-core/css";
import { pageGrid } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";

export const PageGridRoot = createComponent()({
  element: "div",
  polymorphic: ["div", "section", "main", "header", "footer", "article", "aside", "nav", "ul", "ol"],
  Render: (Component, { className, ...props }) => <Component className={cx(pageGrid(), className)} {...props} />,
});

PageGridRoot.displayName = "PageGrid.Root";
