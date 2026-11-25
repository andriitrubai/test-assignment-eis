import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramLeaf = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M31.9993 46C38.7261 46 44.2416 40.8646 44.4108 34.1446C44.695 22.5655 31.9993 11 31.9993 11C31.9993 11 19.7199 22.8775 20.0041 34.4566C20.1259 39.2479 22.9456 43.0577 26.9993 45M32 20V53M37 25L32.0001 30M32.0001 40L39 35M31.9998 36L25 31M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramLeaf.displayName = "Pictogram.Leaf";
