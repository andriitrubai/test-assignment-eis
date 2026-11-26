import { cx } from "@eis/dds-core/css";
import { navbar } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { NavbarBarProps } from "./navbar.types";

export const NavbarBar = createComponent<NavbarBarProps>()({
  element: "div",
  Render: (Component, { className, children, ...props }) => {
    const styles = navbar();

    return (
      <Component className={cx(styles.bar, className)} {...props}>
        <div className={styles.barContainer}>{children}</div>
      </Component>
    );
  },
});

NavbarBar.displayName = "Navbar.Bar";
