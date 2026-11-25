import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramRain1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M13.211 27.04C8.6615 27.04 5.01807 31.0134 5.01807 35.9749C5.01807 41.729 9.63213 44.9972 14.9306 44.9972H25.0022M18.2726 37.3264C15.4976 32.2455 15.4976 22.0837 23.2638 17.0028C30.3926 12.6861 39.1786 15.1189 43.3754 25.4961C50.2493 20.9103 57.3781 25.227 58.7803 32.2347C60.3344 40.6203 52.6294 45.0058 45.0107 45.0058H39.0647M33.1056 43.003L29.1056 49.003"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramRain1.displayName = "Pictogram.Rain1";
