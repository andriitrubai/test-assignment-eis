import { cx } from "@eis/dds-core/css";
import { typographyDisplay } from "@eis/dds-core/recipes";
import { createHeadingComponent } from "@eis/dds-utils";
import type { TypographyDisplayOwnProps } from "./typography.types";

export const TypographyDisplay = createHeadingComponent<TypographyDisplayOwnProps>()({
  Render: (Component, { size, color, align, lineClamp, className, ...props }) => (
    <Component
      className={cx(
        typographyDisplay({ size, color, align, lineClamp: lineClamp ? (`${lineClamp}` as const) : undefined }),
        className,
      )}
      {...props}
    />
  ),
});

TypographyDisplay.displayName = "Typography.Display";
