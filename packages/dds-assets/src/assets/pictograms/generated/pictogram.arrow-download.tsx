import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowDownload = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M20.0003 49H44.0003M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 61.9999 32 61.9999M40 37L32.0008 45L24 37M32 15L32 38"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowDownload.displayName = "Pictogram.ArrowDownload";
