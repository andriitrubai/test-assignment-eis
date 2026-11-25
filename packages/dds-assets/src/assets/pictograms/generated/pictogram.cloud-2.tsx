import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCloud2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M14.6439 45.0456C9.36355 45.0456 5.05542 41.6438 5.05542 35.9189C5.05542 30.9573 8.69885 26.9839 13.2483 26.9839M18.3101 37.4426C15.535 32.3617 15.535 22.1999 23.3012 17.119C30.43 12.8023 39.216 15.2352 43.4129 25.6123C50.2867 21.0265 57.4156 25.3432 58.8178 32.351C60.3718 40.7365 52.6686 45.0449 45.0499 45.0449H14.8309"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCloud2.displayName = "Pictogram.Cloud2";
