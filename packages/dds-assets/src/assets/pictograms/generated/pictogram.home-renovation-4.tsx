import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHomeRenovation4 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M53 25L32 15L11 25M15.0003 49H49.0003L48.9995 27M15.0003 27V45M43 20.2381V15H47.0003V18M31.6299 26V44.7M41.2328 26.2439C40.5733 26.8131 38.8388 27.9423 38.8117 33.1277C38.8117 34.9074 38.5769 37.4639 35.2072 38.4938M22.027 26.2439C22.6865 26.8131 24.421 27.9423 24.4481 33.1277C24.4481 35.3952 24.8275 38.9455 31.639 38.9455"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHomeRenovation4.displayName = "Pictogram.HomeRenovation4";
