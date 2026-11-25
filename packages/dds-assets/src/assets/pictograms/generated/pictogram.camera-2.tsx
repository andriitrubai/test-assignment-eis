import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCamera2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M38.036 43.6396C36.5579 44.5029 34.8378 45 33 45C27.48 45 23 40.5265 23 35C23 29.4801 27.4735 25 33 25C38.52 25 43 29.4735 43 35M27 35C27 31.6896 29.6825 29 33 29M19.5 27H17M21.4966 17H42.5034L44.5986 23H53V49H11L11 23H19.3945"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCamera2.displayName = "Pictogram.Camera2";
