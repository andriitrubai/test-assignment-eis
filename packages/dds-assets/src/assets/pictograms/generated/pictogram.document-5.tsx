import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramDocument5 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4334 48.5667 2 32 2C15.4334 2 2 15.4334 2 32C2 48.5667 15.4334 62 32 62M36.3937 41.5143C34.5231 41.5143 33 40.0595 33 38.2571C33 36.4618 34.5157 35 36.3937 35M36.3926 35C38.2632 35 39.7863 36.4547 39.7863 38.2571M28.3937 30.5142C26.5231 30.5142 25 29.0596 25 27.2571C25 25.4618 26.5157 24 28.3937 24C30.2643 24 31.7882 25.4547 31.7882 27.2572M39 24L25 42M35 53H17V11H39.502C42.4293 13.7323 47 18 47 18V33M39 11V19H43"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramDocument5.displayName = "Pictogram.Document5";
