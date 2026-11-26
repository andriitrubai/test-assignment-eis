import { cx } from "@eis/dds-core/css";
import { navbarMegamenu } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { NavbarMegamenuIntroProps } from "./navbar.types";

export const NavbarMegamenuIntro = createComponent<NavbarMegamenuIntroProps>()({
  element: "div",
  Render: (Component, { title, description, action, footer, className, ...props }) => {
    const styles = navbarMegamenu();

    return (
      <Component className={cx(styles.intro, className)} {...props}>
        <div className={styles.introCard}>
          <div className={styles.introText}>
            <Typography.Heading component="h2" size="sm" lineClamp="1">
              {title}
            </Typography.Heading>
            {description != null && (
              <Typography.Text size="sm" color="muted">
                {description}
              </Typography.Text>
            )}
          </div>
          {action}
        </div>
        {footer != null && (
          <Typography.Text size="sm" color="muted" lineClamp="1" className={styles.introFooter}>
            {footer}
          </Typography.Text>
        )}
      </Component>
    );
  },
});

NavbarMegamenuIntro.displayName = "Navbar.MegamenuIntro";
