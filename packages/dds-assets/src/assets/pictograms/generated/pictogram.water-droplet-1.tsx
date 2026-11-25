import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramWaterDroplet1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62M20.7287 30.9663C19.6223 32.8561 19 35.016 19 37.3108C19 44.3304 24.8085 50 32 50C39.1915 50 45 44.3304 45 37.3108C45 35.016 44.3777 32.8561 43.2713 30.9663L31.9309 12L24.4628 25.0941M32 45.3678C36.6657 45.3678 40.3565 41.6023 40.3565 37"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramWaterDroplet1.displayName = "Pictogram.WaterDroplet1";
