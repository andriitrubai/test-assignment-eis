import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramObservatory = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M28 53V45H36V47.6667M21 27C21 20.5 25 15 32 15C38.0727 15 43 18.4286 43 26.4716V31H19V35L45 35V33.6667M15 37V53H49V37M21 35V49M43 35V49M28 35V40M36 35V40M17 27C17 18.1612 23.7136 11 32 11V14.5"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramObservatory.displayName = "Pictogram.Observatory";
