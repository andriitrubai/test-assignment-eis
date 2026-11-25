import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBoulder = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M46 22.5L37 28M37 28L21 30M37 28L39 36M42 21L37 20L30 21L24 24L16 26L14 27L11 37L16 41H50L53 38V35L50 30L46.179 22.5026M18 37L21 30M21 30L19 29"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBoulder.displayName = "Pictogram.Boulder";
