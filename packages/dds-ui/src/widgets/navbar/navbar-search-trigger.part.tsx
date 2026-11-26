"use client";

import { Button as AriaButton, composeRenderProps } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { navbarMenuItem } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { useNavbarRootContext } from "./navbar-root.context";
import type { NavbarSearchTriggerProps } from "./navbar.types";

export const NavbarSearchTrigger = createComponent<NavbarSearchTriggerProps>()({
  element: AriaButton,
  polymorphic: false,
  Render: (Component, { onPress, className, ...props }) => {
    const context = useNavbarRootContext("Navbar.SearchTrigger");
    const expanded = context.value === "search";
    const styles = navbarMenuItem({ iconOnly: true });

    return (
      <Component
        aria-expanded={expanded}
        data-selected={expanded || undefined}
        onPress={(event) => {
          onPress?.(event);
          context.setValue(expanded ? "" : "search");
        }}
        className={composeRenderProps(className, (current) => cx(styles.root, current))}
        {...props}
      >
        <span className={styles.icon}>
          <Icon.Search size="20" />
        </span>
        <span className={styles.indicator} aria-hidden />
      </Component>
    );
  },
});

NavbarSearchTrigger.displayName = "Navbar.SearchTrigger";
