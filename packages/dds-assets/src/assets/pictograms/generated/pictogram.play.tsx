import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramPlay = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M23 45L45 33L23 19V40M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4334 48.5666 2 32 2C15.4333 2 2 15.4334 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramPlay.displayName = "Pictogram.Play";
