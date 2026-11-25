import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramScale = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32.0001C62 15.4334 48.5667 2 32 2C15.4334 2 2 15.4334 2 32.0001C2 48.5667 15.4334 62 32 62M25 39L19 45M19 40V45H24M39 25L45 19M45 24V19H40M44 49H16.935C15.8663 49 15 48.1336 15 47.0649V20M18 15H46.9646C48.1083 15 49.0354 15.9272 49.0354 17.0709V46.0353M36 36H28V28H36V32.0034"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramScale.displayName = "Pictogram.Scale";
