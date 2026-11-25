import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconMove = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 15L2 12L5 9M2 12H12M15 5L12 2L9 5M12 2V12M9 19L12 22L15 19M12 22V12M19 15L22 12L19 9M22 12H15"
      />
    </Component>
  ),
});

IconMove.displayName = "Icon.Move";
