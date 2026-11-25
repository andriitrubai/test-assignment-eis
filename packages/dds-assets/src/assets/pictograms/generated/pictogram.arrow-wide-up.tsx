import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowWideUp = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M23 48.9995V28.9995H17L32 10.9995L47 28.9995H41M41 33V53H23M37.1703 61.5466C51.2736 59.0968 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4334 2 2 15.4333 2 32C2 48.5666 15.4334 61.9999 32 61.9999"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowWideUp.displayName = "Pictogram.ArrowWideUp";
