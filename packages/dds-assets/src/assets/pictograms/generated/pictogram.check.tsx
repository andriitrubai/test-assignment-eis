import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCheck = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M25 29L31 36L46 18M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32.0001C62 15.4334 48.5667 2 32 2C15.4333 2 2 15.4334 2 32.0001C2 48.5667 15.4333 61.9999 32 61.9999M44.9998 28V45H18.9998V19H36.9998"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCheck.displayName = "Pictogram.Check";
