import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconMoon = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M16.8935 20.723C15.4469 21.5363 13.7776 22.0001 12 22.0001C6.47715 22.0001 2 17.5229 2 12.0001C2 6.79961 5.96975 2.52631 11.0443 2.04517C8.62867 3.42199 7 6.02096 7 9.00033C7 13.4186 10.5817 17.0003 15 17.0003C17.9791 17.0003 20.5779 15.3719 21.9548 12.9566C21.7763 14.8385 21.0761 16.5684 20.0006 18.0002"
      />
    </Component>
  ),
});

IconMoon.displayName = "Icon.Moon";
