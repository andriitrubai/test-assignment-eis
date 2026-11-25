import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowRotateLoop = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2737 59.0968 62 46.8004 62 32.0001C62 15.4334 48.5667 2 32 2C15.4334 2 2 15.4334 2 32.0001C2 48.5667 15.4334 62 32 62M26.9991 23H18.9991V15M23 19C25.7746 16.8006 29.7576 15.5 33.5 15.5C42.6428 15.5 49 22.8572 49 32M41 45C38.2254 47.1994 34.2424 48.5 30.5 48.5C21.3572 48.5 15 41.1428 15 32M37 41H45V49"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowRotateLoop.displayName = "Pictogram.ArrowRotateLoop";
