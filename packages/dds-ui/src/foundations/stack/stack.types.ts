import type { ComponentProps } from "react";
import type { StackVariantProps } from "@eis/dds-core/recipes";
import type { StackRoot } from "./stack-root.part";

type StackVariants = Required<{ [Key in keyof StackVariantProps]: NonNullable<StackVariantProps[Key]> }>;

export type StackDirection = Extract<StackVariants["direction"], string>;

export type StackGap = Extract<StackVariants["gap"], string>;

export type StackAlign = Extract<StackVariants["align"], string>;

export type StackJustify = Extract<StackVariants["justify"], string>;

export type StackRootOwnProps = StackVariantProps;

export type StackRootProps = ComponentProps<typeof StackRoot>;
