import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowWideBackward = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M48 43C44.09 37.6 37.04 34 29 34V41L13 28L29 15V22C41.7 22 52 32.3 52 45"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowWideBackward.displayName = "Pictogram.ArrowWideBackward";
