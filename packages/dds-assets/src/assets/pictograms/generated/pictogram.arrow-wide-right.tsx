import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowWideRight = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4334 2 2 15.4333 2 32C2 48.5666 15.4334 61.9999 32 61.9999M15.0005 41H35.0005V47L53.0005 32L35.0005 17V23M31 23H11V41"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowWideRight.displayName = "Pictogram.ArrowWideRight";
