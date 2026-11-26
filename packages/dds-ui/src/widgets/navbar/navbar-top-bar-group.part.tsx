import { cx } from "@eis/dds-core/css";
import { navbar } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { NavbarTopBarGroupProps } from "./navbar.types";

export const NavbarTopBarGroup = createComponent<NavbarTopBarGroupProps>()({
  element: "div",
  Render: (Component, { className, ...props }) => (
    <Component className={cx(navbar().topBarGroup, className)} {...props} />
  ),
});

NavbarTopBarGroup.displayName = "Navbar.TopBarGroup";
