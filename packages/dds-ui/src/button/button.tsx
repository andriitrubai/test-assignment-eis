"use client";

import { Button as AriaButton, type ButtonProps as AriaButtonProps, composeRenderProps } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { button, type ButtonVariantProps } from "@eis/dds-core/recipes";

export type ButtonProps = AriaButtonProps & ButtonVariantProps;

export const Button = ({ visual, size, className, ...props }: ButtonProps) => {
  const styles = button({ visual, size });

  return <AriaButton className={composeRenderProps(className, (className) => cx(styles, className))} {...props} />;
};
