import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMoon = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M32.9992 44.9999C27.5548 43.3749 22.9455 39.2067 21.3657 33.3372C18.9503 24.3606 24.0168 16.4634 32.9993 13.9999C31.054 13.8634 29.0564 14.0194 27.0654 14.5524C17.4823 17.1069 12.0502 25.5956 14.6157 35.1377C17.1812 44.6798 27.0319 50.0309 36.615 47.4764C38.6061 46.9434 40.4143 46.0854 42.0333 44.9999M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4334 2 2 15.4333 2 32C2 48.5667 15.4334 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMoon.displayName = "Pictogram.Moon";
