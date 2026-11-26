import { cx } from "@eis/dds-core/css";
import { navbarMegamenu } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { NavbarMegamenuProps } from "./navbar.types";

export const NavbarMegamenu = createComponent<NavbarMegamenuProps>()({
  element: "div",
  Render: (Component, { className, ...props }) => (
    <Component className={cx(navbarMegamenu().root, className)} {...props} />
  ),
});

NavbarMegamenu.displayName = "Navbar.Megamenu";
