import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSearch1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2737 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62.0001 32 62.0001M40 27.5C40 34.4039 34.404 40 27.5 40C20.596 40 15 34.4039 15 27.5C15 20.596 20.596 15 27.5 15C32.769 15 37.2726 18.2625 39.1157 22.8701M49 49L40 40"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSearch1.displayName = "Pictogram.Search1";
