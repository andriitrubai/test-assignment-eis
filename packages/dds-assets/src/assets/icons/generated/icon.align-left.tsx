import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconAlignLeft = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M16.5 10H3.5M20.5 6H3.5M20.5 14H3.5M16.5 18H3.5"
      />
    </Component>
  ),
});

IconAlignLeft.displayName = "Icon.AlignLeft";
