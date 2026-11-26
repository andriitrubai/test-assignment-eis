"use client";

import { cx } from "@eis/dds-core/css";
import { navbarMobileMenu } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { useNavbarMobileMenuContext } from "./navbar-mobile-menu.context";
import type { NavbarMobileMenuListProps } from "./navbar.types";

export const NavbarMobileMenuList = createComponent<NavbarMobileMenuListProps>()({
  element: "div",
  Render: (Component, { className, ...props }) => {
    const { value } = useNavbarMobileMenuContext("Navbar.MobileMenuList");
    if (value !== "") return null;

    return <Component className={cx(navbarMobileMenu().list, className)} {...props} />;
  },
});

NavbarMobileMenuList.displayName = "Navbar.MobileMenuList";
