import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramPlayground = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M35 37H21V29.7919C21 27.1544 22.7983 25 25 25C27.2017 25 29 27.1544 29 29.7919V31M35 37C41.5456 37 40.7589 49 49 49M35 37V49H33M29 41H21M29 45H21M29 49H21M17 49H15V27M35 31V23L25.1162 15L15 23"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramPlayground.displayName = "Pictogram.Playground";
