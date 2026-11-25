import { cx } from "@eis/dds-core/css";
import { typographyDisplay } from "@eis/dds-core/recipes";
import { createHeadingComponent } from "@eis/dds-utils";
import type { TypographyDisplayProps } from "./typography.types";

export const TypographyDisplay = createHeadingComponent<TypographyDisplayProps>()({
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
