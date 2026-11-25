import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHotAirBalloon1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M33.2118 41H27.7829C27.7829 41 24.0059 35.1643 21.1555 31.0287C18.0331 26.4919 18.7583 20.5702 20.4706 17.6476C22.1828 14.7249 25.6778 11 31.9931 11C38.3184 11 41.8134 14.7154 43.5256 17.6476C45.2379 20.5798 45.9732 26.4919 42.8407 31.0287C39.9903 35.1643 36.2133 41 36.2133 41M27.0893 17C25.3116 18.9766 24.9231 22.4052 25 25C25.0673 27.3794 26.3302 30.2553 27.0893 32.007C27.8484 33.7588 31 41 31 41M37 17C38.3147 19.1074 39.0538 22.583 38.9969 25.3496C38.9472 27.8864 37.5614 31.1323 37 33M26 45L27.1299 53H36.8701L38 45H30M32 29V31M32 17V25"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHotAirBalloon1.displayName = "Pictogram.HotAirBalloon1";
