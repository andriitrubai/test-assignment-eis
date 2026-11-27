import { cx } from "@eis/dds-core/css";
import { tag } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import type { TagRootProps } from "./tag.types";

export const TagRoot = createComponent<TagRootProps>()({
  element: "span",
  Render: (Component, { tone, variant, size, iconLeft, iconRight, children, className, ...props }) => {
    const styles = tag({ tone, variant, size });

    return (
      <Component className={cx(styles.root, className)} {...props}>
        {iconLeft && <span className={styles.icon}>{iconLeft}</span>}
        <Typography.Text component="span" size="xs" weight="bold" lineClamp="1" className={styles.label}>
          {children}
        </Typography.Text>
        {iconRight && <span className={styles.icon}>{iconRight}</span>}
      </Component>
    );
  },
});

TagRoot.displayName = "Tag";
