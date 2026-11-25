import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconImage = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3.28 18.97C3.64 19.58 4.3 20 5.06 20H18.93C20.07 20 21 19.08 21 17.93V13L16 10L11 15L7 13L3 16V6.07C3 4.93 3.92 4 5.07 4H18.94C20.08 4 21.01 4.92 21.01 6.07V9.52M9 9C9 9.55228 8.55228 10 8 10C7.44772 10 7 9.55228 7 9C7 8.44772 7.44772 8 8 8C8.55228 8 9 8.44772 9 9Z"
      />
    </Component>
  ),
});

IconImage.displayName = "Icon.Image";
