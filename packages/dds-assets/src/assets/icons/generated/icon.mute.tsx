import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconMute = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17 3C17 3 21 5.4 21 12.6C21 14.6 20.69 16.14 20.24 17.32M17 8V14M8.58 8L7.1 9H3V13M13 9V5L11.15 6.25M3 16H7.29L13 20V13.65M4 2L20 22"
      />
    </Component>
  ),
});

IconMute.displayName = "Icon.Mute";
