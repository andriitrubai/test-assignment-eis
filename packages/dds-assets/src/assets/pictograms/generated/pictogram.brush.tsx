import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBrush = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 61.9999 32 61.9999M27 42.9744C27 48.5 19.9223 48.951 15 48.951C18.151 47.9375 14.2504 42.2281 17.9982 38.5304C20.0665 36.4899 23.4257 36.4899 25.5009 38.5304M33.6801 35.8533C32.1512 37.3822 29.6756 37.3822 28.1467 35.8533C26.6178 34.3244 26.6178 31.8488 28.1467 30.3199C29.6756 28.791 47.3634 13.5789 48.8923 15.1078C50.1014 16.3169 40.8256 27.646 36.1494 33.077M18 39.0001C22 39 18.0001 45 22 45"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBrush.displayName = "Pictogram.Brush";
