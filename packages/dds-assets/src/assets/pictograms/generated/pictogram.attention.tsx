import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramAttention = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M44 29.518C43.0126 24.1118 38.0566 20 32.0914 20C25.4143 20 20 25.1494 20 31.5C20 37.8506 25.4143 43 32.0914 43C37.9209 43 42.7879 39.0749 43.9295 33.8522M13.3947 34.3729C21.8363 43.4362 31.5227 42.9966 31.5227 42.9966L32.9545 42.993C32.9545 42.993 44.0115 43.5251 53 31.4996C44.0115 19.4714 32.9545 20.0035 32.9545 20.0035H31.0455C31.0455 20.0035 19.9885 19.4714 11 31.4996M32.9545 42.993V42.9966M32.5 38C28.9106 38 26 35.0894 26 31.5C26 27.9106 28.9106 25 32.5 25C36.0894 25 39 27.9106 39 31.5C39 33.905 37.6927 36.0049 35.75 37.1285M30 31.2L31.875 33L35 30"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramAttention.displayName = "Pictogram.Attention";
