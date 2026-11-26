"use client";

import { cx } from "@eis/dds-core/css";
import { navbarMobileMenu } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { useNavbarMobileMenuContext } from "./navbar-mobile-menu.context";
import type { NavbarMobileMenuFooterProps } from "./navbar.types";

export const NavbarMobileMenuFooter = createComponent<NavbarMobileMenuFooterProps>()({
  element: "div",
  Render: (Component, { className, ...props }) => {
    const { value } = useNavbarMobileMenuContext("Navbar.MobileMenuFooter");
    if (value !== "") return null;

    return <Component className={cx(navbarMobileMenu().footer, className)} {...props} />;
  },
});

NavbarMobileMenuFooter.displayName = "Navbar.MobileMenuFooter";
