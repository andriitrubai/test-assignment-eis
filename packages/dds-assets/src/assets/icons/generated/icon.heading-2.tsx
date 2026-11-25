import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconHeading2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M7.5 8V20M16.5 8V20M9 8H6M16.5 14L7.5 14M9 20H6M18 20H15M18 8H15"
      />
    </Component>
  ),
});

IconHeading2.displayName = "Icon.Heading2";
