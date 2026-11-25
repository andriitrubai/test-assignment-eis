import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramThunderRainCloud = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M35.1406 35.0125L27.1771 45.0056L33.1796 45.074L25.0099 54.9982M13.211 26.9849C8.6615 26.9849 5.01807 30.9583 5.01807 35.9198C5.01807 41.6739 9.69097 45.0436 14.9894 45.0436H21.0523M18.2727 37.4436C15.4977 32.3627 15.4977 22.2009 23.2638 17.1199C30.3927 12.8033 39.1786 15.2361 43.3755 25.6133C50.2494 21.0275 57.3782 25.3441 58.7804 32.3519C60.3344 40.7375 52.6313 45.0459 45.0125 45.0459H38.9047M43.0473 48.9982L39.0473 54.9982M18.9479 48.9982L14.9479 54.9982"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramThunderRainCloud.displayName = "Pictogram.ThunderRainCloud";
