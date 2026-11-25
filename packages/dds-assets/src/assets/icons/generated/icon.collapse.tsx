import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconCollapse = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M22 10.0003L14 10.0003V2.00031M2 13.9998L10 13.9998L10 21.9998"
      />
    </Component>
  ),
});

IconCollapse.displayName = "Icon.Collapse";
