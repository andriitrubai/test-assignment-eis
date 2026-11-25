import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramChampagne = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32.0001C62 15.4334 48.5667 2 32 2C15.4333 2 2 15.4334 2 32.0001C2 48.5667 15.4333 61.9999 32 61.9999M26.6187 11L25.0198 31.0194C24.7169 34.7878 27.9288 38 32 38M32 38C36.0712 38 39.2831 34.7878 38.9802 31.0194L37.3813 11H30.9223M32 38L32 53M32 53H26M32 53H38.2057M33.8825 17H26.2894M30.9651 21V22M34.0009 27V26M29 30V29M34 34V33"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramChampagne.displayName = "Pictogram.Champagne";
