import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconSubscript = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3 4.99994L13 14.9999M13 4.99994L3 14.9999M21 19H17C17 17.5 17.44 17 18.5 16.5C19.56 16 21 15.33 21 14C21 13.53 20.83 13.07 20.52 12.71C20.1999 12.3475 19.7649 12.106 19.2879 12.0259C18.811 11.9458 18.321 12.032 17.9 12.27C17.48 12.51 17.16 12.89 17 13.34"
      />
    </Component>
  ),
});

IconSubscript.displayName = "Icon.Subscript";
