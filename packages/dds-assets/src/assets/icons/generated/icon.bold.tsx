import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconBold = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5.5 12H13.5C15.7091 12 17.5 10.2091 17.5 8C17.5 5.79086 15.7091 4 13.5 4H5.5V12ZM5.5 12H14.5C16.7091 12 18.5 13.7909 18.5 16C18.5 18.2091 16.7091 20 14.5 20H5.5V12Z"
      />
    </Component>
  ),
});

IconBold.displayName = "Icon.Bold";
