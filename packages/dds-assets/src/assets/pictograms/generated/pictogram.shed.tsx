import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramShed = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M15 33V49L49 48.6709V37M27 43V37H39V48M33 41L32.95 48.78M16.99 17L11 31H53L47.01 17H23M15 23H27.43M13 27H35"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramShed.displayName = "Pictogram.Shed";
