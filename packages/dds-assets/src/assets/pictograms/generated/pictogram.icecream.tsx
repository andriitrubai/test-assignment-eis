import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramIcecream = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2737 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M32 53L23 32M23 32H37M23 32C21.6988 30.2218 21 27.8134 21 25.4503C21 17.3212 30.1682 18.2251 30.1682 11C36.5841 13.7116 43 19.4657 43 25.4503C43 27.8074 42.3012 30.2218 41 32L34.0057 48M23 32C29 32 30 28 30 23M31 32C35 32 37 28 37 25C37 22 34 19 34 19"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramIcecream.displayName = "Pictogram.Icecream";
