import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowTurnLeft = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M29.0005 33L19.0005 24L29.0005 15M44.9997 49V32C44.9997 27.432 41.5677 24 36.9997 24H26.9997M37.1703 61.5466C51.2737 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowTurnLeft.displayName = "Pictogram.ArrowTurnLeft";
