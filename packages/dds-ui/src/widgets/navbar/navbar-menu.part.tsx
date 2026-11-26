import { cx } from "@eis/dds-core/css";
import { navbar } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { NavbarMenuProps } from "./navbar.types";

export const NavbarMenu = createComponent<NavbarMenuProps>()({
  element: "nav",
  Render: (Component, { className, ...props }) => <Component className={cx(navbar().menu, className)} {...props} />,
});

NavbarMenu.displayName = "Navbar.Menu";
