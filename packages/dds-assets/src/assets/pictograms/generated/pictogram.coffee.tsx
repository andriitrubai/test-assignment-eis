import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCoffee = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2737 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M44 39L43.0012 49H21L19 29.9292H45L44 35H46.8651C49.1525 35 51 36.8543 51 39.1349C51 41.4223 49.1457 43.2699 46.8651 43.2699M30.0844 29C30.0844 29 29.3245 23 32.3658 20C35.4072 17 35 14 35 11M33.9987 26C33.9987 26 33.7469 23.3941 36.9987 22C40.2506 20.6059 39.9995 18 39.9995 18"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCoffee.displayName = "Pictogram.Coffee";
