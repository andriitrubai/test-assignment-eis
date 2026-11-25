import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconPlane = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M9.84 13.12V16.34L7.68 18.71L8.32 21L12 19.44L15.72 21L16.36 18.71L14.2 16.34V13.12L21.04 15.51V13.23C21.04 12.57 20.67 11.97 20.08 11.66L13.82 8.37999V5.28999C13.82 4.56999 13.51 2.98999 12.02 2.98999C10.53 2.98999 10.22 4.56999 10.22 5.28999V8.37999L3.96 11.66C3.37 11.97 3 12.57 3 13.23V15.51L6.69 13.9"
      />
    </Component>
  ),
});

IconPlane.displayName = "Icon.Plane";
