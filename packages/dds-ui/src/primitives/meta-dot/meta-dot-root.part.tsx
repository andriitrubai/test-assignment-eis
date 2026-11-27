import { Fragment } from "react";
import { cx } from "@eis/dds-core/css";
import { metaDot } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { Separator } from "../separator";
import type { MetaDotProps } from "./meta-dot.types";

const textSizes = { xs: "xs", sm: "sm", md: "base" } as const satisfies Record<
  NonNullable<MetaDotProps["size"]>,
  string
>;

export const MetaDotRoot = createComponent<MetaDotProps>()({
  element: "div",
  Render: (Component, { size = "sm", items, className, ...props }) => {
    const styles = metaDot({ size });

    return (
      <Component className={cx(styles.root, className)} {...props}>
        {items.map((item, index) => (
          <Fragment key={index}>
            {index > 0 && (
              <span aria-hidden className={styles.dot}>
                <Separator.Line variant="dot" className={styles.separator} />
              </span>
            )}
            <Typography.Text component="span" size={textSizes[size]} color="muted" className={styles.item}>
              {item}
            </Typography.Text>
          </Fragment>
        ))}
      </Component>
    );
  },
});

MetaDotRoot.displayName = "MetaDot";
