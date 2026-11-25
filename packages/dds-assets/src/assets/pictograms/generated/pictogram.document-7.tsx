import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramDocument7 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M29.0002 49H19.0002V17C19.0002 14.7126 20.0005 13 22.0005 13C24.0005 13 25.1341 14 25.1341 16C25.1341 18 23.0675 20 23.0675 20H45.8008C45.8008 20 49.7994 19.5 49.7994 15.5C49.7994 11.5 45.8008 11 45.8008 11H27.2008M45 24V49M23 26H41M23 30H41M23 34H41M40 44C40 45.6536 38.6602 47 37 47C35.3399 47 34 45.6602 34 44C34 42.3399 35.3399 41 37 41M31 53L34 49M40 49L43 53M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramDocument7.displayName = "Pictogram.Document7";
