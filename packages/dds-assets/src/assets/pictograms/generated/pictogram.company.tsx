import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCompany = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M45 49H27M27 49V23H45V45M27 49H19.0004L19 36H23.0004M34 48.9999V41H38V45M36 11H41V16M19 26L27 18H34L38 14M31 27H41M31 31H41M31 35H41"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCompany.displayName = "Pictogram.Company";
