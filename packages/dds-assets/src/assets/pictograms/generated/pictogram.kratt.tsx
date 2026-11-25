import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramKratt = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M29.3173 35.3978L48.4086 16.7003L45.2259 25.2017L22.9569 15L43.6345 49L26.1345 40.4987L50 31.9973L19.7741 23.5014L15 31.9973"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramKratt.displayName = "Pictogram.Kratt";
