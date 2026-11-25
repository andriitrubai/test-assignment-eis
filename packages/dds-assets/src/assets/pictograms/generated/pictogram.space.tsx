import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSpace = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M49 49V47M49 43V42M15 31V29M15 25V24M39 18V16M39 12V11M37.1731 61.5466C51.2748 59.0968 62 46.8004 62 32C62 15.4333 48.5682 2 32.0034 2C15.4386 2 2 15.4266 2 32C2 48.5667 15.4318 62 31.9966 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSpace.displayName = "Pictogram.Space";
