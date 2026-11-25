import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramFacemask2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M26 28C27.9641 27.3488 29.9779 27 32 27C34.0221 27 36.0359 27.3488 38 28M39 37C36.7183 37.6299 34.3714 37.9606 32 38C29.6286 37.9606 27.2817 37.6299 25 37M46 26L51 23M20 39L18 31M43.5 35L45.8137 25.8587C36.9365 20.7137 26.1221 20.7137 17.2449 25.8587L13 23.0938M31.5293 43C40.0911 43 46.2412 37.5742 53 33M32.4707 43C23.9089 43 17.7588 37.5742 11 33M28 32H36"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramFacemask2.displayName = "Pictogram.Facemask2";
