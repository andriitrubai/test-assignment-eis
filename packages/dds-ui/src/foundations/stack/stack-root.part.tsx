import { cx } from "@eis/dds-core/css";
import { stack } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { StackRootOwnProps } from "./stack.types";

export const StackRoot = createComponent<StackRootOwnProps>()({
  element: "div",
  polymorphic: ["div", "section", "main", "header", "footer", "article", "aside", "nav", "ul", "ol"],
  Render: (Component, { direction, gap, align, justify, wrap, className, ...props }) => (
    <Component className={cx(stack({ direction, gap, align, justify, wrap }), className)} {...props} />
  ),
});

StackRoot.displayName = "Stack";
