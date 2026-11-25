import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconMap = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M15 8V17M9 8V17M3 7.57895L8.99995 4L15 7.57895L21 4V17.4211L15 21L8.99995 17.4211L3 21V7.57895Z"
      />
    </Component>
  ),
});

IconMap.displayName = "Icon.Map";
