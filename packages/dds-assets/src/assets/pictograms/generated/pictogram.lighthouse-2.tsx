import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramLighthouse2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M34 24L38 53H26L29.931 24M22 50L26.5833 15H37.625L42 50M34 11.9C34 10.85 33.1053 10 32 10C30.8947 10 30 10.85 30 11.9V14M24 26L14 48H18.709M40 26L50 48H45.291M37.1787 61.5932C53.4934 58.7479 64.3923 43.1664 61.5491 26.8397C58.7059 10.5129 43.1359 -0.394117 26.8213 2.4512C10.5066 5.29652 -0.392346 20.878 2.45087 37.2047C4.95561 51.5668 17.4793 62.0674 32.0338 61.9997"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramLighthouse2.displayName = "Pictogram.Lighthouse2";
