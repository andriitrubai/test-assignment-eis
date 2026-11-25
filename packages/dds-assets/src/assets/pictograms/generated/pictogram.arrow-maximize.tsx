import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowMaximize = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4334 48.5667 2 32 2C15.4333 2 2 15.4334 2 32C2 48.5667 15.4333 61.9999 32 61.9999M37 15H49V27M34.0004 30L45.0004 19M27.0002 49H15.0002V37M30.0009 34L19.0009 45"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowMaximize.displayName = "Pictogram.ArrowMaximize";
