import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { FooterSocialsProps } from "./footer.types";

export const FooterSocials = createComponent<FooterSocialsProps>()({
  element: "ul",
  Render: (Component, { className, ...props }) => <Component className={cx(footer().socials, className)} {...props} />,
});

FooterSocials.displayName = "Footer.Socials";
