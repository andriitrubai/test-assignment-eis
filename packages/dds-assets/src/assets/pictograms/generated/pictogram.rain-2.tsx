import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramRain2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M31.0254 45.0522L27.0254 51.0522M29.0254 37.0234L25.0254 43.0234M39.0918 37.0234L35.0918 43.0234M13.211 26.939C8.6615 26.939 5.01807 30.9124 5.01807 35.8739C5.01807 41.628 9.69097 44.9977 14.9894 44.9977H18.9921M18.2727 37.3977C15.4977 32.3168 15.4977 22.155 23.2638 17.074C30.3927 12.7574 39.1786 15.1902 43.3755 25.5674C50.2494 20.9816 57.3782 25.2983 58.7804 32.306C60.3344 40.6916 52.6313 45 45.0125 45H42.9923"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramRain2.displayName = "Pictogram.Rain2";
