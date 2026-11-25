import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramStar = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32.0001C62 15.4334 48.5667 2 32 2C15.4333 2 2 15.4334 2 32.0001C2 48.5667 15.4333 61.9999 32 61.9999M41 47L32.4952 40.9751L20 49L25 36.0125L15 27.9598H28L31.9504 15L36.1322 27.9598L49 27.9875L40 36.0125L45 49"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramStar.displayName = "Pictogram.Star";
