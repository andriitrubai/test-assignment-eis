import { cx } from "@eis/dds-core/css";
import { typographyHeading } from "@eis/dds-core/recipes";
import { createHeadingComponent } from "@eis/dds-utils";
import type { TypographyHeadingOwnProps } from "./typography.types";

export const TypographyHeading = createHeadingComponent<TypographyHeadingOwnProps>()({
  Render: (Component, { size, color, align, lineClamp, className, ...props }) => (
    <Component
      className={cx(
        typographyHeading({ size, color, align, lineClamp: lineClamp ? (`${lineClamp}` as const) : undefined }),
        className,
      )}
      {...props}
    />
  ),
});

TypographyHeading.displayName = "Typography.Heading";
