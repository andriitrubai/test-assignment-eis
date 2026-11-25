import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowWideForward = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M17 43C20.91 37.6 27.96 34 36 34V41L52 28L36 15V22C23.3 22 13 32.3 13 45"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowWideForward.displayName = "Pictogram.ArrowWideForward";
