import type { ComponentProps } from "react";
import type { ContainerVariantProps } from "@eis/dds-core/recipes";
import type { ContainerRoot } from "./container-root.part";

export type ContainerWidth = Extract<NonNullable<ContainerVariantProps["width"]>, string>;

export type ContainerRootOwnProps = ContainerVariantProps;

export type ContainerRootProps = ComponentProps<typeof ContainerRoot>;
