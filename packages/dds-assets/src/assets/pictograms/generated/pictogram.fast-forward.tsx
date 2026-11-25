import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramFastForward = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2737 59.0968 62 46.8005 62 32.0001C62 15.4334 48.5667 2 32 2C15.4333 2 2 15.4334 2 32.0001C2 48.5668 15.4333 62.0001 32 62.0001M36 45L49 32L36 19V39.002M19 45L32 32L19 19V39.002"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramFastForward.displayName = "Pictogram.FastForward";
