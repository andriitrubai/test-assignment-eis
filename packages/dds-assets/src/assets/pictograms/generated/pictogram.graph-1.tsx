import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramGraph1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M49 49H15V18M37.1787 61.5932C53.4934 58.7479 64.3923 43.1664 61.5491 26.8397C58.7059 10.5129 43.1359 -0.394117 26.8213 2.4512C10.5066 5.29652 -0.392346 20.878 2.45087 37.2047C4.95561 51.5668 17.4793 62.0674 32.0338 61.9997M19 43.0581C34.2157 43.0581 40.5 43.5581 47 21.0581M49 25.2895L47 21.0581L43 23.2899"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramGraph1.displayName = "Pictogram.Graph1";
