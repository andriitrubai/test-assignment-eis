import { cx } from "@eis/dds-core/css";
import { detail } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { Separator } from "../separator";
import type { DetailRootProps } from "./detail.types";

export const DetailRoot = createComponent<DetailRootProps>()({
  element: "div",
  Render: (Component, { type = "default", label, value, className, ...props }) => {
    const styles = detail();

    return (
      <Component className={cx(styles.root, className)} {...props}>
        <Separator.Line orientation="vertical" variant="solid" aria-hidden="true" />
        <div className={styles.content}>
          <Typography.Text size="sm" uppercase>
            {label}
          </Typography.Text>
          {type === "highlight" ? (
            <Typography.Text size="2xl">{value}</Typography.Text>
          ) : (
            <Typography.Text size="lg">{value}</Typography.Text>
          )}
        </div>
      </Component>
    );
  },
});

DetailRoot.displayName = "Detail";
