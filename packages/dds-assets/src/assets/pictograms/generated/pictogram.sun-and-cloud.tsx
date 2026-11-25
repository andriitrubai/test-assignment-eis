import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSunAndCloud = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M28.6651 43.6662C26.7366 40.3286 26.7366 33.6637 32.1362 30.3363C37.1007 27.5004 43.2123 29.0975 46.1297 35.9058C50.9161 32.8958 55.8707 35.7317 56.8498 40.3286C57.7398 44.8435 54.6346 49.0001 48.6119 49.0001H22.8699C19.646 49.0001 17.0747 46.3383 17.0747 43.0007C17.0747 39.6631 19.646 37.0012 22.8699 37.0012M17.0269 36.0001C12.9634 33.8912 10.4632 29.3413 11.0981 24.5293C11.9813 18.4853 17.5719 14.2895 23.576 15.1004C28.786 15.8707 32.5787 19.9392 32.9666 25.0414M23.0024 7.03613L23.01 11.0807M36.9526 11.0807L33 15.0002M11 36.9901L8.96704 39.0001M7.11064 25.0302L2.97827 25.0096M11 15.0001L7.11011 11.0807"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSunAndCloud.displayName = "Pictogram.SunAndCloud";
