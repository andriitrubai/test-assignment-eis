import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramThunderCloud = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M13.211 26.9453C8.6615 26.9453 5.01807 30.9187 5.01807 35.8803C5.01807 41.6343 9.69097 45.004 14.9894 45.004H21.0523M18.2727 37.4041C15.4977 32.3231 15.4977 22.1613 23.2638 17.0804C30.3927 12.7638 39.1786 15.1966 43.3755 25.5737C50.2494 20.988 57.3782 25.3046 58.7804 32.3124C60.3344 40.6979 52.6313 45.0064 45.0125 45.0064H38.9047M35.1404 34.9729L27.1769 44.966L33.1794 45.0344L25.075 55.0185"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramThunderCloud.displayName = "Pictogram.ThunderCloud";
