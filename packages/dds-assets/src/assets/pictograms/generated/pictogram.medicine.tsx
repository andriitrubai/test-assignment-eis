import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMedicine = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M44 53H23.9978C21.7862 53 20 51.0337 20 48.6154V24L26 18H38L44 24V49M38 14V11H26V14M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M30.9992 25H29.0041V30.0041H24V36.0024H29.0041V41H35.0025V36.0024H40V30.0041H35.0025V25"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMedicine.displayName = "Pictogram.Medicine";
