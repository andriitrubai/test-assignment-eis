import { cx } from "@eis/dds-core/css";
import { typographyText } from "@eis/dds-core/recipes";
import { createTextComponent } from "@eis/dds-utils";
import type { TypographyTextOwnProps } from "./typography.types";

export const TypographyText = createTextComponent<TypographyTextOwnProps>()({
  Render: (Component, { size, weight, italic, underline, uppercase, color, align, lineClamp, className, ...props }) => (
    <Component
      className={cx(
        typographyText({
          size,
          weight,
          italic,
          underline,
          uppercase,
          color,
          align,
          lineClamp: lineClamp ? (`${lineClamp}` as const) : undefined,
        }),
        className,
      )}
      {...props}
    />
  ),
});

TypographyText.displayName = "Typography.Text";
