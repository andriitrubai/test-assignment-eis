import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagIe = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#ff9811"
        d="M64 32C64 18.2412 55.316 6.51174 43.1304 1.99049V62.0099C55.316 57.4882 64 45.759 64 32Z"
      />
      <path fill="#6da544" d="M0 32C0 45.759 8.684 57.4882 20.8696 62.0097V1.99049C8.684 6.51174 0 18.2412 0 32Z" />
    </Component>
  ),
});

FlagIe.displayName = "Flag.Ie";
