import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramStcube1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1722 61.5446C51.275 59.0911 62 46.8029 62 32C62 15.43 48.57 2 32 2C15.43 2 2 15.43 2 32C2 48.57 15.43 62 32 62M15 29H42M15 35H42M15 25.1379L19.1379 21M43 19L40 16M49 40L45 44M20 44L24 49M15 15H49V49.0001H15V15Z"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramStcube1.displayName = "Pictogram.Stcube1";
