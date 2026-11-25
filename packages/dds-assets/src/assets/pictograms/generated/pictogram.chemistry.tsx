import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramChemistry = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M29 23V31L18.3573 46.2028C17.439 47.3907 18.3969 49 20.0221 49H44.6837C46.3089 49 47.2668 47.3907 46.3485 46.2028L35 31V19M34.9987 19C36.104 19 37 18.1045 37 17C37 15.8954 36.104 15 34.9987 15H29.0013C27.896 15 27 15.8954 27 17C27 18.1045 27.896 19 29.0013 19M25 37H31M22 41H33M20 45H37"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramChemistry.displayName = "Pictogram.Chemistry";
