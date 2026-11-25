import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHomeRenovation16 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M45 37H49V41M39 37H15V41M20 33H15V27M25 33H49V27M15 45V49H19M49 45V49H45M25 49H29M35 49H39M53 25L49.0001 23M11 25L15.0003 23M47.0003 18V15H42.0003V19.5L45 21M19 21L22.25 19.5M28 17L32 15L36.5 17"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHomeRenovation16.displayName = "Pictogram.HomeRenovation16";
