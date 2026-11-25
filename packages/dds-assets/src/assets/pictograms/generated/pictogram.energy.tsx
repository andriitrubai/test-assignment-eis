import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramEnergy = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M26.0008 62L31.31 36.6559L18.0594 39.0313L37.0008 2L32.6838 27.3439L45.9344 24.9686L33.0008 50M32 2C15.4333 2 2 15.4333 2 32C2 45.2912 10.642 56.559 22.6068 60.5044M41.3932 3.49561C53.3648 7.44101 62 18.7088 62 32C62 48.5666 48.5667 62 32.0001 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramEnergy.displayName = "Pictogram.Energy";
