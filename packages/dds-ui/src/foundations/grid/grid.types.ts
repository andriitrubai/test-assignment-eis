import type { ComponentProps } from "react";
import type { GridItemVariantProps, GridVariantProps } from "@eis/dds-core/recipes";
import type { GridItem } from "./grid-item.part";
import type { GridRoot } from "./grid-root.part";

type GridVariants = Required<{ [Key in keyof GridVariantProps]: NonNullable<GridVariantProps[Key]> }>;

type GridItemVariants = Required<{ [Key in keyof GridItemVariantProps]: NonNullable<GridItemVariantProps[Key]> }>;

export type GridColumns = Extract<GridVariants["columns"], string>;

export type GridGap = Extract<GridVariants["gap"], string>;

export type GridItemSpan = Extract<GridItemVariants["span"], string>;

export type GridItemStart = Extract<GridItemVariants["start"], string>;

export type GridRootOwnProps = GridVariantProps;

export type GridRootProps = ComponentProps<typeof GridRoot>;

export type GridItemOwnProps = GridItemVariantProps;

export type GridItemProps = ComponentProps<typeof GridItem>;
