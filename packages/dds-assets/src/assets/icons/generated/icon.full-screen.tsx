import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconFullScreen = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 9V5H9M9 19H5V15M19 15V19H15M15 5H19V9"
      />
    </Component>
  ),
});

IconFullScreen.displayName = "Icon.FullScreen";
