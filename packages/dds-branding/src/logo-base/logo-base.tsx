import { createSVGComponent } from "@eis/dds-utils";
import type { LogoBaseProps } from "./logo-base.types";

export const LogoBase = createSVGComponent<LogoBaseProps>()({
  Render: (Component, { label, ...props }) => (
    <Component
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      focusable="false"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...props}
    />
  ),
});

LogoBase.displayName = "LogoBase";
