import { cx } from "@eis/dds-core/css";
import { separator } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { SeparatorRootProps } from "./separator.types";

export const SeparatorRoot = createComponent<SeparatorRootProps>()({
  element: "div",
  Render: (Component, { className, ...props }) => <Component className={cx(separator().root, className)} {...props} />,
});

SeparatorRoot.displayName = "Separator.Root";
