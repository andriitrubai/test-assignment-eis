import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagTo = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#d80027"
        d="M20.8696 16.6956V12.5217H16.6956V16.6956H12.5217V20.8696H16.6956V25.0435H20.8696V20.8696H25.0435V16.6956H20.8696Z"
      />
      <path
        fill="#d80027"
        d="M32 0V32C14.327 32.0001 7.30312 32 0 32.0001C0 49.673 14.327 64 32 64C49.673 64 64 49.673 64 32C64 14.327 49.673 0 32 0Z"
      />
    </Component>
  ),
});

FlagTo.displayName = "Flag.To";
