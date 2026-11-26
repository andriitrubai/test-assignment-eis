"use client";

import { cx } from "@eis/dds-core/css";
import { navbarMobileMenu } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { useNavbarMobileMenuContext } from "./navbar-mobile-menu.context";
import type { NavbarMobileMenuSectionProps } from "./navbar.types";

export const NavbarMobileMenuSection = createComponent<NavbarMobileMenuSectionProps>()({
  element: "div",
  Render: (Component, { value, className, ...props }) => {
    const context = useNavbarMobileMenuContext("Navbar.MobileMenuSection");
    if (context.value !== value) return null;

    return <Component className={cx(navbarMobileMenu().section, className)} {...props} />;
  },
});

NavbarMobileMenuSection.displayName = "Navbar.MobileMenuSection";
