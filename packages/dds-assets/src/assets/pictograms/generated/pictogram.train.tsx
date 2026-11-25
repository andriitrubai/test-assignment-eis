import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramTrain = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M23 11H41M38.6 14.87L31 21H37.1899C44.3508 21 45 30 45 30V45H22M22.4739 45H19V28.8663C19 28.8663 18.9727 21 25 21M39 33H25M15 53L20 48M44 48L49 53M27 49H37M23 53H41M32 31.82V25.22M27 38H37M23 39V37M41 39V37"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramTrain.displayName = "Pictogram.Train";
