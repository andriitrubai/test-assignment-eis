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
import type { NavbarMobileMenuTriggerProps } from "./navbar.types";

export const NavbarMobileMenuTrigger = createComponent<NavbarMobileMenuTriggerProps>()({
  element: AriaButton,
  polymorphic: false,
  Render: (Component, { value, arrow = true, onPress, className, children, ...props }) => {
    const menu = useNavbarMobileMenuContext("Navbar.MobileMenuTrigger", { optional: true });
    const frame = useRef<HTMLDivElement>(null);
    const styles = navbarMobileMenuItem({ type: "level1" });

    useEffect(() => {
      if (value !== undefined && menu?.takeFocus(`trigger:${value}`)) frame.current?.querySelector("button")?.focus();
    }, [menu, value]);

    return (
      <NavbarMobileMenuItemFrame ref={frame}>
        <Component
          onPress={(event) => {
            onPress?.(event);
            if (value !== undefined) menu?.open(value);
          }}
          className={composeRenderProps(className, (current) => cx(styles.control, current))}
          {...props}
        >
          {composeRenderProps(children, (content) => (
            <>
              <Typography.Text component="span" size="base" weight="bold" className={styles.label}>
                {content}
              </Typography.Text>
              {arrow && (
                <span className={styles.cue}>
                  <Icon.ArrowRight size="20" />
                </span>
              )}
            </>
          ))}
        </Component>
      </NavbarMobileMenuItemFrame>
    );
  },
});

NavbarMobileMenuTrigger.displayName = "Navbar.MobileMenuTrigger";
