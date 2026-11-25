import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconRestaurant = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M7 20V4M10 4V8.29C10 9.39 9.1 10.29 8 10.29H6C4.9 10.29 4 9.39 4 8.29V4M19 20V4C19 4 15 5.97 15 8V12L16.48 13.44"
      />
    </Component>
  ),
});

IconRestaurant.displayName = "Icon.Restaurant";
