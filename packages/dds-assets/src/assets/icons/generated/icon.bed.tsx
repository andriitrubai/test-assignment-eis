import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconBed = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M21 16V13C21 11.9 20.1 11 19 11H5C3.9 11 3 11.9 3 13V19M21 16H6M21 16V19M4 8.46V8C4 6.9 4.9 6 6 6H10C11.1 6 12 6.9 12 8V11V8.14M14.32 6H18C19.1 6 20 6.9 20 8V11"
      />
    </Component>
  ),
});

IconBed.displayName = "Icon.Bed";
