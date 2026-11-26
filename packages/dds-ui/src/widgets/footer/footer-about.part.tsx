import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { FooterAboutProps } from "./footer.types";

export const FooterAbout = createComponent<FooterAboutProps>()({
  element: "div",
  Render: (Component, { className, ...props }) => <Component className={cx(footer().about, className)} {...props} />,
});

FooterAbout.displayName = "Footer.About";
