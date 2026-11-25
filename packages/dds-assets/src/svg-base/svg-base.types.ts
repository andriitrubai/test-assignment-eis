import type { ComponentProps } from "react";
import type { IconVariantProps } from "@eis/dds-core/recipes";
import type { SvgBase } from "./svg-base";

export type SvgBaseSize = NonNullable<IconVariantProps["size"]>;

export type SvgBaseProps = IconVariantProps & {
  label?: string;
};

export type SvgAssetProps = ComponentProps<typeof SvgBase>;
