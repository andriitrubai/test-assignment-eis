import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconLayout = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3 12V8H13V12H6M21 19H16V8H21V16M10 19H3V15H13V19M3 5H21"
      />
    </Component>
  ),
});

IconLayout.displayName = "Icon.Layout";
