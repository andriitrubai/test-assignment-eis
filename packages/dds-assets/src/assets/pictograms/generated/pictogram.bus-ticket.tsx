import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBusTicket = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M28 39V40.0354M36 39V40.0354M40 31.7016V25H24V35H40M24 39V43H40V39M26 46.1062V43M37 46.1062V43M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M28 32L32 35M42.9972 53C44.1682 51.7708 44.829 51.0772 46 49.8479V14.1521C44.829 12.9228 44.1682 12.2292 42.9972 11H39C39 15.0585 35.8664 18.3479 32 18.3479C28.1336 18.3479 25 15.0585 25 11H21.0029C19.8318 12.2292 19.171 12.9228 18 14.1521V49.8479L21.0029 53H39.0066"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBusTicket.displayName = "Pictogram.BusTicket";
