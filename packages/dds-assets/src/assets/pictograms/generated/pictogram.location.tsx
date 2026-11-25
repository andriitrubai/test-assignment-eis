import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramLocation = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M27.9991 23C27.9991 20.7873 29.7929 19 31.9991 19C34.2119 19 35.9991 20.7938 35.9991 23C35.9991 25.2128 34.2054 27 31.9991 27M40.2694 23.3356C40.2694 18.735 36.5609 15 31.9929 15C27.4248 15 23.7163 18.735 23.7163 23.3356C23.7163 24.8555 24.1291 26.2731 24.8329 27.5H24.8262L31.9929 40L39.1596 27.5H39.1528M26.0012 38L12.0012 42L27.9993 49L54.0012 44L50.0012 38H38.5012M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramLocation.displayName = "Pictogram.Location";
