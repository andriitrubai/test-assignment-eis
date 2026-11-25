import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramClock1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 61.9999 32 61.9999M32 11V32L45 41M11 32H13.0708M51 32H53.0709M32 53.0708V51"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramClock1.displayName = "Pictogram.Clock1";
