import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowTurnRight = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M35 33L45 24L35 15M19.0008 49V32C19.0008 27.432 22.4328 24 27.0008 24H37.0008M37.1703 61.5466C51.2737 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowTurnRight.displayName = "Pictogram.ArrowTurnRight";
