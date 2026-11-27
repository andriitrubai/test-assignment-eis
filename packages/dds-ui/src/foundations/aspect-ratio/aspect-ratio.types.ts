import type { AspectRatioVariantProps } from "@eis/dds-core/recipes";

export type AspectRatioRootProps =
  | { ratio?: "1-1"; portrait?: false }
  | { ratio: Exclude<NonNullable<AspectRatioVariantProps["ratio"]>, "1-1">; portrait?: boolean };
