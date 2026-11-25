import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBrokenHeart = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M36 44.9999L46.2006 34.5576C49.9332 30.5433 50 23.4999 46.2006 20.0106C42.6737 16.251 38.375 16.6929 35 19.0689M32 48.9999L17.7994 34.5576C14.0669 30.5358 14.0669 24.0249 17.7994 20.0106C23 15.4999 28.5688 17.4488 32 21.9999L38 28.9999L27 27.9999L35 36.9999L28 37.9999L31 41.9999M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBrokenHeart.displayName = "Pictogram.BrokenHeart";
