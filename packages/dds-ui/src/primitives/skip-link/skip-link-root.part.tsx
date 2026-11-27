import { cx } from "@eis/dds-core/css";
import { skipLink } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { SkipLinkRootProps } from "./skip-link.types";

export const SkipLinkRoot = createComponent<SkipLinkRootProps>()({
  element: "a",
  polymorphic: false,
  Render: (Component, { className, ...props }) => <Component className={cx(skipLink(), className)} {...props} />,
});

SkipLinkRoot.displayName = "SkipLink";
