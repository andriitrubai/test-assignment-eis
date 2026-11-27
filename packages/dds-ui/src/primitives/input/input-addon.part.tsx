import { cx } from "@eis/dds-core/css";
import { input } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { InputAddonProps } from "./input.types";

export const InputAddon = createComponent<InputAddonProps>()({
  element: "span",
  Render: (Component, { className, ...props }) => <Component className={cx(input().addon, className)} {...props} />,
});

InputAddon.displayName = "Input.Addon";
