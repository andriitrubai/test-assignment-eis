import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconOrderedList = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3 4L4 3V7M3 10H5L3 14H5M3 17H5V18.9986M5 18.9986V21H3M5 18.9986H4M9 4.99862H21M9 11.9986H21M9 18.9986H21"
      />
    </Component>
  ),
});

IconOrderedList.displayName = "Icon.OrderedList";
