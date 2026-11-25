import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramTrainTunnel = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M27 49H37.25M29 45H35.25M31 41H33M25 53H39M19 53L26 39M45 53L38 39M15 39V27.87C15 23.3958 16.7911 19.1049 19.9792 15.9411C23.1673 12.7774 27.4913 11 32 11C36.5087 11 40.8327 12.7774 44.0208 15.9411C47.2089 19.1049 49 23.3958 49 27.87V39M21 39V31.4664C21 28.6905 22.1589 26.0284 24.2218 24.0655C26.2847 22.1027 29.0826 21 32 21C34.9174 21 37.7153 22.1027 39.7782 24.0655C41.8411 26.0284 43 28.6905 43 31.4664V39"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramTrainTunnel.displayName = "Pictogram.TrainTunnel";
