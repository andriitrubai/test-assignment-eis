import { cx } from "@eis/dds-core/css";
import { navbarMobileMenuItem } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Separator } from "../../primitives";
import type { NavbarMobileMenuItemFrameProps } from "./navbar.types";

export const NavbarMobileMenuItemFrame = createComponent<NavbarMobileMenuItemFrameProps>()({
  element: "div",
  Render: (Component, { className, children, ...props }) => {
    const styles = navbarMobileMenuItem();

    return (
      <Component className={cx(styles.root, className)} {...props}>
        {children}
        <div aria-hidden className={styles.separator}>
          <Separator.Line />
        </div>
      </Component>
    );
  },
});

NavbarMobileMenuItemFrame.displayName = "Navbar.MobileMenuItemFrame";
