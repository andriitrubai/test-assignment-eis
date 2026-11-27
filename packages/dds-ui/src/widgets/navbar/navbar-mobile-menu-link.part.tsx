"use client";

import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { navbarMobileMenuItem } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { useDDSUIContext } from "../../providers";
import { useNavbarRootContext } from "./navbar-root.context";
import { NavbarMobileMenuItemFrame } from "./navbar-mobile-menu-item-frame.part";
import type { NavbarMobileMenuLinkProps } from "./navbar.types";

export const NavbarMobileMenuLink = createComponent<NavbarMobileMenuLinkProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { level = 1, arrow = true, onPress, className, children, ...props }) => {
    const { link: Anchor } = useDDSUIContext("Navbar.MobileMenuLink");
    const root = useNavbarRootContext("Navbar.MobileMenuLink", { optional: true });
    const styles = navbarMobileMenuItem({ type: level === 2 ? "level2" : "level1" });

    return (
      <NavbarMobileMenuItemFrame>
        <Component
          onPress={(event) => {
            onPress?.(event);
            root?.setValue("");
          }}
          className={composeRenderProps(className, (value) => cx(styles.control, value))}
          render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
          {...props}
        >
          {composeRenderProps(children, (content) => (
            <>
              <Typography.Text
                component="span"
                size={level === 2 ? "lg" : "base"}
                weight={level === 2 ? undefined : "bold"}
                className={styles.label}
              >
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

NavbarMobileMenuLink.displayName = "Navbar.MobileMenuLink";
