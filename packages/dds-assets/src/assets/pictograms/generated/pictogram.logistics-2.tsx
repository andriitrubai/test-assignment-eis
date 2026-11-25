import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramLogistics2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M18 45V39L31 35L37 39V49L24 53L18 49M27 21V15L40 11L46 15V25L33 29L27 25M24 48V42.7085L22 42M33 24V18.7085L31 18M24 43L33 40M33 18.6731L41.0194 16M11 29V33H18M11 33L23 25M53 35V31H46M53 31L41 39M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramLogistics2.displayName = "Pictogram.Logistics2";
