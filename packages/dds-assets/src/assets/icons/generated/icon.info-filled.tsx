import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconInfoFilled = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M20 2C21.1046 2 22 2.89543 22 4V20C22 21.1046 21.1046 22 20 22H4C2.89543 22 2 21.1046 2 20V4C2 2.89543 2.89543 2 4 2H20ZM12 10.5C11.4477 10.5 11 10.9477 11 11.5V18C11 18.5523 11.4477 19 12 19C12.5523 19 13 18.5523 13 18V11.5C13 10.9477 12.5523 10.5 12 10.5ZM12 5C11.4477 5 11 5.44772 11 6V7.5C11 8.05228 11.4477 8.5 12 8.5C12.5523 8.5 13 8.05228 13 7.5V6C13 5.44771 12.5523 5 12 5Z"
      />
    </Component>
  ),
});

IconInfoFilled.displayName = "Icon.InfoFilled";
