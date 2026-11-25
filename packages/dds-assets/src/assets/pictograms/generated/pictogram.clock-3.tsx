import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramClock3 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M24.9902 26.0202L13.9902 25.9902M22.9398 32.0202H16.0298M38.9898 36.0202L34.9598 32.0202V24.4402M18.9902 37.9902L24.54 38.0202C25.64 39.9302 27.28 41.5702 29.38 42.6702C35.26 45.7502 42.53 43.4902 45.61 37.6102C48.69 31.7302 46.43 24.4602 40.55 21.3802C38.73 20.4302 36.79 19.9902 34.87 20.0002H11"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramClock3.displayName = "Pictogram.Clock3";
