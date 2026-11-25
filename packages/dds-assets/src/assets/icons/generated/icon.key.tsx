import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconKey = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M4.99002 20.58C2.46002 19.47 1.31002 16.52 2.42002 13.99C3.53002 11.46 6.48002 10.31 9.01002 11.42L19 4H22V8L20.5 9.01L18.25 8.2L17.89 10.83L16.53 11.79L14.16 11.01L13.81 13.67L11.92 15.07C12.1 16.03 12.01 17.05 11.59 18.02C10.9 19.59 9.50002 20.63 7.93002 20.93M6.00002 17H6.01"
      />
    </Component>
  ),
});

IconKey.displayName = "Icon.Key";
