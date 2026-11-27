import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { FooterContactProps } from "./footer.types";

export const FooterContact = createComponent<FooterContactProps>()({
  element: "li",
  Render: (Component, { icon, className, children, ...props }) => {
    const styles = footer();

    return (
      <Component className={cx(styles.contact, className)} {...props}>
        {icon && <span className={styles.contactIcon}>{icon}</span>}
        <Typography.Text component="span" size="base" color="main">
          {children}
        </Typography.Text>
      </Component>
    );
  },
});

FooterContact.displayName = "Footer.Contact";
