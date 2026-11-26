import type {
  TypographyDisplayVariantProps,
  TypographyHeadingVariantProps,
  TypographyTextVariantProps,
} from "@eis/dds-core/recipes";

export type TypographyDisplayProps = TypographyDisplayVariantProps;

export type TypographyHeadingProps = TypographyHeadingVariantProps;

export type TypographyTextProps = Omit<TypographyTextVariantProps, "size" | "uppercase"> &
  (
    | { size?: TypographyTextVariantProps["size"]; uppercase?: false }
    | { size: Extract<TypographyTextVariantProps["size"], "sm" | "xs" | "xxs">; uppercase: true }
  );
