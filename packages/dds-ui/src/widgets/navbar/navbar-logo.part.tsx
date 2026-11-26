"use client";

import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { navbar } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { useDDSUIContext } from "../../providers";
import type { NavbarLogoProps } from "./navbar.types";

export const NavbarLogo = createComponent<NavbarLogoProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { className, ...props }) => {
    const { link: Anchor } = useDDSUIContext("Navbar.Logo");

    return (
      <Component
        className={composeRenderProps(className, (value) => cx(navbar().logo, value))}
        render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
        {...props}
      />
    );
  },
});

NavbarLogo.displayName = "Navbar.Logo";
