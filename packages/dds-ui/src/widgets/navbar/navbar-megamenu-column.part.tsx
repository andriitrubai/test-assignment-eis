import { cx } from "@eis/dds-core/css";
import { navbarMegamenu } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Separator } from "../../primitives";
import type { NavbarMegamenuColumnProps } from "./navbar.types";

export const NavbarMegamenuColumn = createComponent<NavbarMegamenuColumnProps>()({
  element: "div",
  Render: (Component, { className, children, ...props }) => {
    const styles = navbarMegamenu();

    return (
      <Component className={cx(styles.column, className)} {...props}>
        <div aria-hidden className={styles.columnSeparator}>
          <Separator.Line orientation="vertical" />
        </div>
        <div className={styles.columnList}>{children}</div>
      </Component>
    );
  },
});

NavbarMegamenuColumn.displayName = "Navbar.MegamenuColumn";
