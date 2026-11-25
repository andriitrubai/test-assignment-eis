import type {
  TypographyDisplayVariantProps,
  TypographyHeadingVariantProps,
  TypographyTextVariantProps,
} from "@eis/dds-core/recipes";

export type TypographyLineClamp = 1 | 2 | 3 | 4;

export type TypographyDisplayProps = Omit<TypographyDisplayVariantProps, "lineClamp"> & {
  lineClamp?: TypographyLineClamp;
};

export type TypographyHeadingProps = Omit<TypographyHeadingVariantProps, "lineClamp"> & {
  lineClamp?: TypographyLineClamp;
};

export type TypographyTextSize = NonNullable<TypographyTextVariantProps["size"]>;

export type TypographyTextUppercaseSize = Extract<TypographyTextSize, "sm" | "xs" | "xxs">;

export type TypographyTextCasingProps =
  { size?: TypographyTextSize; uppercase?: false } | { size: TypographyTextUppercaseSize; uppercase: true };

export type TypographyTextProps = Omit<TypographyTextVariantProps, "size" | "uppercase" | "lineClamp"> &
  TypographyTextCasingProps & {
    lineClamp?: TypographyLineClamp;
  };
