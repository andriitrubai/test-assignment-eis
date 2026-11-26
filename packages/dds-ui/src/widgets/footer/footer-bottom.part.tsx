import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { FooterBottomProps } from "./footer.types";

export const FooterBottom = createComponent<FooterBottomProps>()({
  element: "div",
  Render: (Component, { className, ...props }) => <Component className={cx(footer().bottom, className)} {...props} />,
});

FooterBottom.displayName = "Footer.Bottom";
