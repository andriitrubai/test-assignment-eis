import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramIglu = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M19 21V15H23V17M23.8338 33H19C19 29.6931 20.2032 27 23 27C25.7968 27 27 29.6806 27 33M41 37V31C41 28.4048 39.5583 27 37 27C34.4417 27 33.0727 28.895 33.0727 31.5V43H52.535C52.535 43 56.3097 21 42.3501 21L32.0108 21.3441L21.6522 21C7.683 21 11.4673 43 11.4673 43H27"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramIglu.displayName = "Pictogram.Iglu";
