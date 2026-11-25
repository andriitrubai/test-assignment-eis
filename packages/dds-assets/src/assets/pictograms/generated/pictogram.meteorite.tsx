import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMeteorite = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M31.0001 31L28.0001 29L26.0001 32L18.0001 34L15.0001 43L20.0001 47L28.0001 49L36.0001 42L34.0001 36M35.0006 17L27.0006 25M46 15L37 23M49.3991 28.1333L39.7324 37.8M43 26L40 28.9M26 44L25 40M25 40L21 37M25 40L27 38M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMeteorite.displayName = "Pictogram.Meteorite";
