import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSolarPanel3 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M38.5798 7.13C38.5798 11.21 35.2698 14.52 31.1898 14.52C27.1098 14.52 23.7998 11.21 23.7998 7.13C23.7998 5.6 24.2698 4.18 25.0598 3M16 11.6901L20.09 9.33008M38.0605 16.3301L41.5105 19.5601M21.3496 19.95L24.5396 16.46M31.1904 22.99V17.95M47.0998 12.1201L42.2598 9.33008M26.1504 32.8032L40.4566 47.059M22.3213 34.1853L37.3525 49.1892M18.2363 35.7957L33.2675 50.7892M30.2558 52.8882L44.3067 45.5524L26.8861 28.0859L15 32.45V48.867M23.5771 45.3551V41.2405"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSolarPanel3.displayName = "Pictogram.SolarPanel3";
