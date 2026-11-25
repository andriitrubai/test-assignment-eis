import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconBluetooth = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 12L18 7L12 2V8M12 12L6 17M12 12L6 7M12 12L18 17L12 22V12Z"
      />
    </Component>
  ),
});

IconBluetooth.displayName = "Icon.Bluetooth";
