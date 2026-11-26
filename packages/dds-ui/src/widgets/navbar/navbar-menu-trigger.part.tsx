"use client";

import { useEffect } from "react";
import { Button as AriaButton, composeRenderProps } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { navbarMenuItem } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { useNavbarRootContext } from "./navbar-root.context";
import type { NavbarMenuTriggerProps } from "./navbar.types";

const reserved = new Set(["search", "mobile"]);

export const NavbarMenuTrigger = createComponent<NavbarMenuTriggerProps>()({
  element: AriaButton,
  polymorphic: false,
  Render: (Component, { value, placement, selected = false, onPress, className, children, ...props }) => {
    const context = useNavbarRootContext("Navbar.MenuTrigger");
    const expanded = context.value === value;
    const styles = navbarMenuItem({ placement });

    useEffect(() => {
      if (reserved.has(value)) {
        console.warn(`Navbar.MenuTrigger: value "${value}" is reserved by Navbar.Root and opens another panel.`);
      }
    }, [value]);

    return (
      <Component
        aria-current={selected ? "true" : undefined}
        aria-expanded={expanded}
        onPress={(event) => {
          onPress?.(event);
          context.setValue(expanded ? "" : value);
        }}
        className={composeRenderProps(className, (current) => cx(styles.root, current))}
        {...props}
      >
        {composeRenderProps(children, (content) => (
          <>
            <Typography.Text component="span" size="sm" className={styles.label}>
              {content}
            </Typography.Text>
            <span className={styles.chevron}>
              <Icon.ChevronDown size="20" />
            </span>
            <span className={styles.indicator} aria-hidden />
          </>
        ))}
      </Component>
    );
  },
});

NavbarMenuTrigger.displayName = "Navbar.MenuTrigger";
