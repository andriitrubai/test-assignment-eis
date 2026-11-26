import { cx } from "@eis/dds-core/css";
import { navbar } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { NavbarActionsProps } from "./navbar.types";

export const NavbarActions = createComponent<NavbarActionsProps>()({
  element: "div",
  Render: (Component, { className, ...props }) => <Component className={cx(navbar().actions, className)} {...props} />,
});

NavbarActions.displayName = "Navbar.Actions";
