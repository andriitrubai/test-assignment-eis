import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramTent = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M34.7491 11L13 47L11 43M35 19L51 49M35 33L37 53L51 49L53 44.2742M29 11L32 15M32 23L28.6786 53L17 49"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramTent.displayName = "Pictogram.Tent";
