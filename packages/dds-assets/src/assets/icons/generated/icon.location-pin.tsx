import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconLocationPin = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17 17.0437C18.7737 15.0045 20 12.9241 20 10.6C20 6.40264 16.4183 3 12 3C7.58172 3 4 6.40264 4 10.6C4 14.7974 8 18.2 12 22C12.8459 21.1964 13.6919 20.4105 14.5 19.6311M10.4999 13.5845C9.06504 12.7571 8.57341 10.9247 9.40184 9.49167C10.2303 8.05864 12.065 7.56764 13.4999 8.39501C14.9348 9.22237 15.4264 11.0548 14.598 12.4878C14.3672 12.8871 14.0582 13.2133 13.7015 13.4582"
      />
    </Component>
  ),
});

IconLocationPin.displayName = "Icon.LocationPin";
