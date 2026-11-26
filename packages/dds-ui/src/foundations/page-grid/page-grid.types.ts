import type { ComponentProps } from "react";
import type { GridItemVariantProps } from "@eis/dds-core/recipes";
import type { PageGridItem } from "./page-grid-item.part";
import type { PageGridRoot } from "./page-grid-root.part";

type GridItemVariants = Required<{ [Key in keyof GridItemVariantProps]: NonNullable<GridItemVariantProps[Key]> }>;

export type PageGridItemSpan = Extract<GridItemVariants["span"], string>;

export type PageGridItemStart = Extract<GridItemVariants["start"], string>;

export type PageGridRootProps = ComponentProps<typeof PageGridRoot>;

export type PageGridItemOwnProps = GridItemVariantProps;

export type PageGridItemProps = ComponentProps<typeof PageGridItem>;
