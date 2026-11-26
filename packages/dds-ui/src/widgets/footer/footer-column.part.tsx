import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { FooterColumnProps } from "./footer.types";

export const FooterColumn = createComponent<FooterColumnProps>()({
  element: "div",
  Render: (Component, { className, ...props }) => <Component className={cx(footer().column, className)} {...props} />,
});

FooterColumn.displayName = "Footer.Column";
