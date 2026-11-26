import { cx } from "@eis/dds-core/css";
import { container } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { ContainerRootOwnProps } from "./container.types";

export const ContainerRoot = createComponent<ContainerRootOwnProps>()({
  element: "div",
  polymorphic: ["div", "section", "main", "header", "footer", "article", "aside", "nav"],
  Render: (Component, { width, className, ...props }) => (
    <Component className={cx(container({ width }), className)} {...props} />
  ),
});

ContainerRoot.displayName = "Container";
