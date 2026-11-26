import type { ReactNode } from "react";
import type { ButtonVariantProps } from "@eis/dds-core/recipes";

export type ButtonDefaultToneProps = {
  tone?: "default";
  variant?: ButtonVariantProps["variant"];
  size?: ButtonVariantProps["size"];
  iconOnly?: boolean;
};

export type ButtonDestructiveToneProps = {
  tone: "destructive";
  variant?: "primary";
  size?: Exclude<ButtonVariantProps["size"], "lg">;
  iconOnly?: false;
};

export type ButtonRootProps = (ButtonDefaultToneProps | ButtonDestructiveToneProps) & {
  children?: ReactNode;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};
