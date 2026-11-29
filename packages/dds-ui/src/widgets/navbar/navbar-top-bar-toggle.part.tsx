"use client";

import { composeRenderProps, ToggleButton as AriaToggleButton } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { navbarMenuItem } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { NavbarTopBarToggleProps } from "./navbar.types";

export const NavbarTopBarToggle = createComponent<NavbarTopBarToggleProps>()({
  element: AriaToggleButton,
  polymorphic: false,
  Render: (Component, { className, children, ...props }) => {
    const styles = navbarMenuItem({ placement: "top-menu-bar" });

    return (
      <Component className={composeRenderProps(className, (value) => cx(styles.root, value))} {...props}>
        {composeRenderProps(children, (content) => (
          <>
            <Typography.Text component="span" size="sm" className={styles.label}>
              {content}
            </Typography.Text>
            <span className={styles.indicator} aria-hidden />
          </>
        ))}
      </Component>
    );
  },
});

NavbarTopBarToggle.displayName = "Navbar.TopBarToggle";
