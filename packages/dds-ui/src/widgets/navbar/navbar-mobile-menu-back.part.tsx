"use client";

import { useEffect, useRef } from "react";
import { Button as AriaButton, composeRenderProps } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { navbarMobileMenuItem } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { NavbarMobileMenuItemFrame } from "./navbar-mobile-menu-item-frame.part";
import { useNavbarMobileMenuContext } from "./navbar-mobile-menu.context";
import type { NavbarMobileMenuBackProps } from "./navbar.types";

export const NavbarMobileMenuBack = createComponent<NavbarMobileMenuBackProps>()({
  element: AriaButton,
  polymorphic: false,
  Render: (Component, { onPress, className, children, ...props }) => {
    const menu = useNavbarMobileMenuContext("Navbar.MobileMenuBack", { optional: true });
    const frame = useRef<HTMLDivElement>(null);
    const styles = navbarMobileMenuItem({ type: "back" });

    useEffect(() => {
      if (menu?.takeFocus("back")) frame.current?.querySelector("button")?.focus();
    }, [menu]);

    return (
      <NavbarMobileMenuItemFrame ref={frame}>
        <Component
          onPress={(event) => {
            onPress?.(event);
            menu?.back();
          }}
          className={composeRenderProps(className, (current) => cx(styles.control, current))}
          {...props}
        >
          {composeRenderProps(children, (content) => (
            <>
              <span className={styles.cue}>
                <Icon.ArrowLeft size="20" />
              </span>
              <Typography.Text component="span" size="base" weight="bold" className={styles.label}>
                {content}
              </Typography.Text>
            </>
          ))}
        </Component>
      </NavbarMobileMenuItemFrame>
    );
  },
});

NavbarMobileMenuBack.displayName = "Navbar.MobileMenuBack";
