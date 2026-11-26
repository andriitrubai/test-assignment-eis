import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { FooterMenuProps } from "./footer.types";

export const FooterMenu = createComponent<FooterMenuProps>()({
  element: "ul",
  Render: (Component, { className, ...props }) => <Component className={cx(footer().menu, className)} {...props} />,
});

FooterMenu.displayName = "Footer.Menu";
