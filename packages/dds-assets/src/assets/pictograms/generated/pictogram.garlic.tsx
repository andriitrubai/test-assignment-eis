import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramGarlic = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M38.5 47C38.5 47 53 47.5 53 38C53 27.0156 35 28.5 35 11M25.5 47C25.5 47 11 47.5 11 38C11 27.0156 29 28.5 29 11M33.0705 21C33.0705 25 33.9344 26.8048 37 29C39.0472 30.4659 43 32.5001 43 38C43 44.0752 38.0751 49 32 49M32 49L32.0256 53.0001M32 49C25.9249 49 21 44.0751 21 38C21 35.1015 22.121 32.4649 23.9532 30.5M36 49V51.4345M28 49V51.4345"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramGarlic.displayName = "Pictogram.Garlic";
