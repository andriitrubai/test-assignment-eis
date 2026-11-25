import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconFullScreenExit = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M16 20V16H20M4 16H8L8 20M8 4L8 8L4 8M20 8L16 8V4"
      />
    </Component>
  ),
});

IconFullScreenExit.displayName = "Icon.FullScreenExit";
