import { cx } from "@eis/dds-core/css";
import { navbar } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { NavbarTopBarProps } from "./navbar.types";

export const NavbarTopBar = createComponent<NavbarTopBarProps>()({
  element: "div",
  Render: (Component, { className, children, ...props }) => {
    const styles = navbar();

    return (
      <Component className={cx(styles.topBar, className)} {...props}>
        <div className={styles.topBarContent}>{children}</div>
      </Component>
    );
  },
});

NavbarTopBar.displayName = "Navbar.TopBar";
