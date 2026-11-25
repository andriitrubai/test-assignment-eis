import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramFog = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M21 13H35M9.00826 13H15.0005M21 36H39.0035M6 36H10M45 36H51.0531M5 21H19M25.042 21H50.9998M45 28H59M15 28H38.9861M31 51H36.0368M41 51H53M9 43H33"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramFog.displayName = "Pictogram.Fog";
