import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconGrid = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M2 2H6V6H2V2ZM10 2H14V6H10V2ZM18 2H22V6H18V2ZM2 10H6V14H2V10ZM10 10H14V14H10V10ZM18 10H22V14H18V10ZM2 18H6V22H2V18ZM10 18H14V22H10V18ZM18 18H22V22H18V18Z"
      />
    </Component>
  ),
});

IconGrid.displayName = "Icon.Grid";
