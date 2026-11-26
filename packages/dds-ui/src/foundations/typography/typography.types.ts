import type {
  TypographyDisplayVariantProps,
  TypographyHeadingVariantProps,
  TypographyTextVariant,
  TypographyTextVariantProps,
} from "@eis/dds-core/recipes";
import type { ConditionalValue } from "@eis/dds-core/types";

export type TypographyDisplayProps = TypographyDisplayVariantProps;

export type TypographyHeadingProps = TypographyHeadingVariantProps;

export type TypographyTextProps = Omit<TypographyTextVariantProps, "size" | "uppercase"> &
  (
    | { size?: TypographyTextVariantProps["size"]; uppercase?: false }
    | {
        size: ConditionalValue<Extract<NonNullable<TypographyTextVariant["size"]>, "sm" | "xs" | "xxs">>;
        uppercase: ConditionalValue<boolean>;
      }
  );
