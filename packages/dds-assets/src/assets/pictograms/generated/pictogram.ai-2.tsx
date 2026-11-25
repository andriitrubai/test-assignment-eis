import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramAi2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M37 51L33.0001 36L21 31.9999L33.0001 28L37 13L41 28L53 32L41 36L39 42M21 25L19.5 19.5L15 18L19.5 16.5L21 11L22.5 16.5L27 18L22.5 19.5M25 53L23.5 47.5L19 46L23.5 44.5L25 39L26.5 44.5L31 46L26.5 47.5"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramAi2.displayName = "Pictogram.Ai2";
