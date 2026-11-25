import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconTrain = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 11H17M7 6H17M13 19H6.17C4.97 19 4 18.03 4 16.83V7.17C4 5.97 4 2 12 2C20 2 20 5.97 20 7.17V16.83C20 18.03 19.03 19 17.83 19H16L19 22M12 11V6M5 22L8 19M15.99 15H16M8 15H8.00998"
      />
    </Component>
  ),
});

IconTrain.displayName = "Icon.Train";
