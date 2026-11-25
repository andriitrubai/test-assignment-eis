import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconCross = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 19.0001L19 5.00006M5 5.00006L9 9.00006M15 15.0001L19 19.0001"
      />
    </Component>
  ),
});

IconCross.displayName = "Icon.Cross";
