"use client";

import { useMemo, useRef } from "react";
import { cx } from "@eis/dds-core/css";
import { navbarMobileMenu } from "@eis/dds-core/recipes";
import { createComponent, useControllableState } from "@eis/dds-utils";
import { NavbarMobileMenuContextProvider } from "./navbar-mobile-menu.context";
import type { NavbarMobileMenuContextData, NavbarMobileMenuProps } from "./navbar.types";

export const NavbarMobileMenu = createComponent<NavbarMobileMenuProps>()({
  element: "nav",
  Render: (Component, { value: valueProp, defaultValue = "", onValueChange, className, ...props }) => {
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue,
      onChange: onValueChange,
    });
    const pendingFocus = useRef<string | null>(null);
    const context = useMemo<NavbarMobileMenuContextData>(
      () => ({
        value,
        open: (next) => {
          pendingFocus.current = "back";
          setValue(next);
        },
        back: () => {
          pendingFocus.current = `trigger:${value}`;
          setValue("");
        },
        takeFocus: (target) => {
          if (pendingFocus.current !== target) return false;
          pendingFocus.current = null;
          return true;
        },
      }),
      [value, setValue],
    );

    return (
      <NavbarMobileMenuContextProvider value={context}>
        <Component className={cx(navbarMobileMenu().root, className)} {...props} />
      </NavbarMobileMenuContextProvider>
    );
  },
});

NavbarMobileMenu.displayName = "Navbar.MobileMenu";
