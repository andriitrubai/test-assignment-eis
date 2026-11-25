import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSnow1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M27.2227 47.0091L28.2181 46.3455M27.2227 41.9511L34.7996 47.0092M31.0144 47.5983V48.9999M31.0144 39.9333V41.274M31.2242 44.3346L34.7994 41.9511M13.211 26.9644C8.6615 26.9644 5.01807 30.9378 5.01807 35.8993C5.01807 41.6534 9.69097 45.0231 14.9894 45.0231H23.0131M18.2727 37.4231C15.4977 32.3422 15.4977 22.1804 23.2638 17.0994C30.3927 12.7828 39.1786 15.2156 43.3755 25.5927C50.2494 21.007 57.3782 25.3236 58.7804 32.3314C60.3344 40.7169 52.6313 45.0254 45.0125 45.0254H39.0047"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSnow1.displayName = "Pictogram.Snow1";
