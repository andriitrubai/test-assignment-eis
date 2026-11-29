import type { ReactNode } from "react";
import type { button, ButtonVariantProps } from "@eis/dds-core/recipes";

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

export type ButtonLinkProps = ButtonRootProps & {
  href: string;
};

export type ButtonContentProps = {
  styles: ReturnType<typeof button>;
  size?: ButtonVariantProps["size"];
  iconOnly?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  isPending?: boolean;
  children?: ReactNode;
};
