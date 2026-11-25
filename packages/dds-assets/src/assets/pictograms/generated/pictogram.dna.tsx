import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramDna = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1722 61.5446C51.275 59.0911 62 46.8029 62 32C62 15.43 48.57 2 32 2C15.43 2 2 15.43 2 32C2 48.57 15.43 62 32 62M21.0004 11C21.0004 30.7848 43.0004 33.2153 43.0004 53M29.0012 35C25.2699 39.1323 21.0012 45.3335 21.0012 53M42.0013 11C42.0013 18.85 38.8482 24.7998 35.0013 29M39.0004 41H34.0004M41.0004 45H32.0004M42.7129 49H29.5004M25.0004 23H31.0004M23.0004 19H33.0004M22.0004 15H35.2129"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramDna.displayName = "Pictogram.Dna";
