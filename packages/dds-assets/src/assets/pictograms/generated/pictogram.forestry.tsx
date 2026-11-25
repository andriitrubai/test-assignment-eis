import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramForestry = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M15 31L29 18M43.75 42H49L38 15L28 42H38M38 25V49M38 39L35 35M38 33L41 29M27 15H32V20M19 39V49M19 47L15 45M19 45L23 43M19 42L21 41M19 44L17 43"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramForestry.displayName = "Pictogram.Forestry";
