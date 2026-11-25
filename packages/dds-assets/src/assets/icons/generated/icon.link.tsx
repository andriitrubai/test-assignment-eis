import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconLink = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M10 8H6C3.79086 8 2 9.79086 2 12C2 14.2091 3.79086 16 6 16H10M14 16H18C20.2091 16 22 14.2091 22 12C22 9.79086 20.2091 8 18 8L14 8M7 12H17"
      />
    </Component>
  ),
});

IconLink.displayName = "Icon.Link";
