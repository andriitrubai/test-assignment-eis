import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconSwap = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M18 8H4M7 5L4 8L7 11M6 16H20M17 19L20 16L17 13"
      />
    </Component>
  ),
});

IconSwap.displayName = "Icon.Swap";
