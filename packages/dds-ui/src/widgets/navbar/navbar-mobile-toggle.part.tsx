"use client";

import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { navbar } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Button } from "../../primitives";
import { useNavbarRootContext } from "./navbar-root.context";
import type { NavbarMobileToggleProps } from "./navbar.types";

export const NavbarMobileToggle = createComponent<NavbarMobileToggleProps>()({
  element: "span",
  polymorphic: false,
  Render: (Component, { openLabel = "Open menu", closeLabel = "Close menu", className, ...props }) => {
    const context = useNavbarRootContext("Navbar.MobileToggle");
    const expanded = context.value === "mobile";

    return (
      <Component className={cx(navbar().mobileToggle, className)} {...props}>
        <Button
          variant={expanded ? "secondary" : "tertiary"}
          size="sm"
          iconOnly
          aria-label={expanded ? closeLabel : openLabel}
          aria-expanded={expanded}
          onPress={() => context.setValue(expanded ? "" : "mobile")}
        >
          {expanded ? <Icon.Cross /> : <Icon.HamburgerMenu />}
        </Button>
      </Component>
    );
  },
});

NavbarMobileToggle.displayName = "Navbar.MobileToggle";
