import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { alert } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { AlertRootProps } from "./alert.types";

export const AlertRoot = createComponent<AlertRootProps>()({
  element: "div",
  Render: (Component, { tone, icon, className, children, ...props }) => {
    const styles = alert({ tone });

    return (
      <Component className={cx(styles.root, className)} {...props}>
        <span className={styles.icon} aria-hidden="true">
          {icon ?? <Icon.Info2 size="24" />}
        </span>
        <div className={styles.content}>{children}</div>
      </Component>
    );
  },
});

AlertRoot.displayName = "Alert";
