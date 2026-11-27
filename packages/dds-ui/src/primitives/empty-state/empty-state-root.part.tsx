import { cx } from "@eis/dds-core/css";
import { emptyState } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { EmptyStateRootProps } from "./empty-state.types";

export const EmptyStateRoot = createComponent<EmptyStateRootProps>()({
  element: "div",
  Render: (Component, { title, titleLevel = "h3", description, illustration, compact, className, ...props }) => {
    const styles = emptyState({ compact });

    return (
      <Component className={cx(styles.root, className)} {...props}>
        {illustration && <div className={styles.illustration}>{illustration}</div>}
        <div className={styles.text}>
          <Typography.Heading
            component={titleLevel}
            size={compact ? "xs" : "sm"}
            color="main"
            align="center"
            className={styles.title}
          >
            {title}
          </Typography.Heading>
          {description && (
            <Typography.Text size="base" color="main" align="center" lineClamp="2" className={styles.description}>
              {description}
            </Typography.Text>
          )}
        </div>
      </Component>
    );
  },
});

EmptyStateRoot.displayName = "EmptyState.Root";
