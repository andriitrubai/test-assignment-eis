import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBattery = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M35.9995 46H13.0007V15H50.9995V33M21.0625 22V26.1349M23.1349 24.0709H19M45 24H41M47 42V34L40 46H45V53L50.9998 42"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBattery.displayName = "Pictogram.Battery";
