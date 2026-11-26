"use client";

import { useEffect, useState } from "react";
import { cx } from "@eis/dds-core/css";
import { navbar } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { useNavbarRootContext } from "./navbar-root.context";
import type { NavbarPanelProps } from "./navbar.types";

const exitDuration = 150;

export const NavbarPanel = createComponent<NavbarPanelProps>()({
  element: "div",
  Render: (Component, { value, className, ...props }) => {
    const context = useNavbarRootContext("Navbar.Panel");
    const open = context.value === value;
    const [mounted, setMounted] = useState(open);

    useEffect(() => {
      if (open) {
        setMounted(true);
        return undefined;
      }
      const timer = window.setTimeout(() => setMounted(false), exitDuration);
      return () => window.clearTimeout(timer);
    }, [open]);

    if (!open && !mounted) return null;

    const panelBreakpoint = value === "search" ? "all" : value === "mobile" ? "mobile" : "desktop";

    return (
      <Component
        data-exiting={open ? undefined : true}
        aria-hidden={open ? undefined : true}
        inert={!open}
        className={cx(navbar({ panelBreakpoint }).panel, className)}
        {...props}
      />
    );
  },
});

NavbarPanel.displayName = "Navbar.Panel";
