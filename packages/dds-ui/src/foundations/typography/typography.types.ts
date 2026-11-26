import type { ComponentProps } from "react";
import type {
  TypographyDisplayVariantProps,
  TypographyHeadingVariantProps,
  TypographyTextVariantProps,
} from "@eis/dds-core/recipes";
import type { TypographyDisplay } from "./typography-display.part";
import type { TypographyHeading } from "./typography-heading.part";
import type { TypographyText } from "./typography-text.part";

export type TypographyLineClamp = 1 | 2 | 3 | 4;

export type TypographyDisplayOwnProps = Omit<TypographyDisplayVariantProps, "lineClamp"> & {
  lineClamp?: TypographyLineClamp;
};

export type TypographyDisplayProps = ComponentProps<typeof TypographyDisplay>;

export type TypographyHeadingOwnProps = Omit<TypographyHeadingVariantProps, "lineClamp"> & {
  lineClamp?: TypographyLineClamp;
};

export type TypographyHeadingProps = ComponentProps<typeof TypographyHeading>;

export type TypographyTextSize = NonNullable<TypographyTextVariantProps["size"]>;

export type TypographyTextUppercaseSize = Extract<TypographyTextSize, "sm" | "xs" | "xxs">;

export type TypographyTextCasingProps =
  { size?: TypographyTextSize; uppercase?: false } | { size: TypographyTextUppercaseSize; uppercase: true };

export type TypographyTextOwnProps = Omit<TypographyTextVariantProps, "size" | "uppercase" | "lineClamp"> &
  TypographyTextCasingProps & {
    lineClamp?: TypographyLineClamp;
  };

export type TypographyTextProps = ComponentProps<typeof TypographyText>;
