import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { FooterManagedByProps } from "./footer.types";

export const FooterManagedBy = createComponent<FooterManagedByProps>()({
  element: "div",
  Render: (Component, { logo, className, children, ...props }) => {
    const styles = footer();

    return (
      <Component className={cx(styles.managedBy, className)} {...props}>
        {logo && <span className={styles.logo}>{logo}</span>}
        <Typography.Text size="sm" color="muted">
          {children}
        </Typography.Text>
      </Component>
    );
  },
});

FooterManagedBy.displayName = "Footer.ManagedBy";
