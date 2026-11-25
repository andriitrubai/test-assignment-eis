import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSolarPanel4 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M38.5798 7.13C38.5798 11.21 35.2698 14.52 31.1898 14.52C27.1098 14.52 23.7998 11.21 23.7998 7.13C23.7998 5.6 24.2698 4.18 25.0598 3M16 11.6901L20.09 9.33008M38.0605 16.3301L41.5105 19.5601M21.3496 19.95L24.5396 16.46M31.1904 22.99V17.95M47.0998 12.1201L42.2598 9.33008M28.7962 34.7298L25.3271 33.1647M35.9828 37.9865L32.0094 36.1913L28.3545 37.8485M38.8931 33.0726L32.1055 36.1453M42.9919 41.1512L38.9211 39.3099L35.1777 41.0016M45.7521 36.2258L39.584 39.0108M21.7172 37.8024L18.2305 36.2258M28.752 40.9901L25.0617 39.333L17.8936 42.5783M36.1236 44.3274L31.9732 42.4631L24.752 45.7199M11 39.5058L32 30L53 39.5058L32 49L11 39.5058Z"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSolarPanel4.displayName = "Pictogram.SolarPanel4";
