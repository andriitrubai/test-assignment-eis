import type { ComponentProps, ReactNode } from "react";
import type { ButtonVariantProps } from "@eis/dds-core/recipes";
import type { ButtonRoot } from "./button-root.part";

type ButtonVariants = Required<{ [Key in keyof ButtonVariantProps]: NonNullable<ButtonVariantProps[Key]> }>;

export type ButtonSize = ButtonVariants["size"];

export type ButtonVariant = ButtonVariants["variant"];

export type ButtonTone = ButtonVariants["tone"];

export type ButtonDefaultToneProps = {
  tone?: "default";
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
};

export type ButtonDestructiveToneProps = {
  tone: "destructive";
  variant?: "primary";
  size?: Exclude<ButtonSize, "lg">;
  iconOnly?: false;
};

export type ButtonRootOwnProps = (ButtonDefaultToneProps | ButtonDestructiveToneProps) & {
  children?: ReactNode;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};

export type ButtonRootProps = ComponentProps<typeof ButtonRoot>;
