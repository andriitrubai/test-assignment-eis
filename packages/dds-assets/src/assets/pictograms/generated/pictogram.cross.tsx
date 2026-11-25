import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCross = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32.0001C62 15.4334 48.5667 2 32 2C15.4333 2 2 15.4334 2 32.0001C2 48.5667 15.4333 62 32 62M34.9458 48.8332V28.3306H47V22.7623H34.9458V11H29.0542V22.7623H17V28.3306H29.0542V53H34.9458"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCross.displayName = "Pictogram.Cross";
