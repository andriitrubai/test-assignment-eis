import { cx } from "@eis/dds-core/css";
import { icon } from "@eis/dds-core/recipes";
import { createSVGComponent } from "@eis/dds-utils";
import type { SvgBaseProps } from "./svg-base.types";

export const SvgBase = createSVGComponent<SvgBaseProps>()({
  Render: (Component, { size, label, className, ...props }) => (
    <Component
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      focusable="false"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx(icon({ size }), className)}
      {...props}
    />
  ),
});

SvgBase.displayName = "SvgBase";
