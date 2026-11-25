import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconAlignRight = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M20.5 10H7.5M20.5 6H3.5M20.5 14H3.5M20.5 18H7.5"
      />
    </Component>
  ),
});

IconAlignRight.displayName = "Icon.AlignRight";
