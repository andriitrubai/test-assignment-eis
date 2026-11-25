import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowTraffic = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62M33 40.5171L41 48.9997L49 40.5171M31 23.4824L23 14.9998L15 23.4824M40.9997 15V42.6728M23.0003 49L23.0003 21.3272"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowTraffic.displayName = "Pictogram.ArrowTraffic";
