import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramRain3 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M14.9919 45.0128C9.71162 45.0128 5.01807 41.6917 5.01807 35.9667C5.01807 31.0052 8.6615 27.0317 13.211 27.0317M18.2727 37.4905C15.4977 32.4096 15.4977 22.2477 23.2638 17.1668C30.3927 12.8502 39.1786 15.283 43.3755 25.6601C50.2494 21.0744 57.3782 25.391 58.7804 32.3988C60.3344 40.7843 52.6313 45.0928 45.0125 45.0928M29 37.0212L25 43.0212M39 37.0212L35 43.0212M31 45.0001L27 51.0001M41 45.0001L37 51.0001M21 45.0001L17 51.0001"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramRain3.displayName = "Pictogram.Rain3";
