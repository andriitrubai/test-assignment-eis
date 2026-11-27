import { cx } from "@eis/dds-core/css";
import { highlight } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { HighlightColumnProps } from "./highlight.types";

export const HighlightColumn = createComponent<HighlightColumnProps>()({
  element: "ul",
  Render: (Component, { className, ...props }) => <Component className={cx(highlight().list, className)} {...props} />,
});

HighlightColumn.displayName = "Highlight.Column";
