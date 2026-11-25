import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowWideDown = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4334 2 2 15.4333 2 32C2 48.5666 15.4334 61.9999 32 61.9999M40.9998 15.0005V35.0005H46.9998L31.9998 53.0005L16.9998 35.0005H22.9998M22.9998 30.9995V10.9995L40.9998 10.9995"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowWideDown.displayName = "Pictogram.ArrowWideDown";
