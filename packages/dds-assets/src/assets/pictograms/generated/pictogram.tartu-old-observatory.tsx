import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramTartuOldObservatory = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M38.9999 45V38L31.9999 34L24.9999 38V49M30.9999 31V27H33.9999V31M43 43V39M20.9999 39V43M48 39V43M15.9999 43L15.9999 39M53 39V41M10.9999 41V39M24.9999 21V23M38.9999 23V21M32.0001 21.7987L31.9999 20M40.9999 24C40.9999 24 38 22 31.9999 22C25.9999 22 22.9999 24 22.9999 24M39.0001 18C37.7605 17.5888 35.3811 17 31.8679 17C28.5838 17 26.2984 17.5094 25.0001 17.9159M11 35L16.5264 33H26M26.0001 27V37M53 35.0001L47.5 33.0001H38M38 27.0001V37.0001M29.9999 49V41H33.9999V45M31.9999 16.5V11H36.9999V13H35.6742M10.9999 49H52.9999"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramTartuOldObservatory.displayName = "Pictogram.TartuOldObservatory";
