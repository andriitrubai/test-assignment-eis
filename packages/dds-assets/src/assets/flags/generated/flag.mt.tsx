import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagMt = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path fill="#d80027" d="M32 0C49.673 0 64 14.327 64 32C64 49.673 49.673 64 32 64" />
      <path
        fill="#94a3b8"
        d="M22.2609 12.5217V8.34787H18.087V12.5217H13.913V16.6956H18.087V20.8696H22.2609V16.6956H26.4347V12.5217H22.2609Z"
      />
    </Component>
  ),
});

FlagMt.displayName = "Flag.Mt";
