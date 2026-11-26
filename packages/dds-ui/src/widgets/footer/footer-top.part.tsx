import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { FooterTopProps } from "./footer.types";

export const FooterTop = createComponent<FooterTopProps>()({
  element: "div",
  Render: (Component, { className, ...props }) => <Component className={cx(footer().top, className)} {...props} />,
});

FooterTop.displayName = "Footer.Top";
