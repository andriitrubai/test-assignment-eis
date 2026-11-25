import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconVolume = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3 16H7.29L13 20V5L7.1 9H3V13M17 3C17 3 21 5.4 21 12.6C21 19.8 17 21 17 21M17 8V16"
      />
    </Component>
  ),
});

IconVolume.displayName = "Icon.Volume";
