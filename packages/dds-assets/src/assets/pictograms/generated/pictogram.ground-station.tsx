import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramGroundStation = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M36.4248 27.6527C35.4254 28.2735 34.0601 28.0401 33.3803 27.1275C32.7005 26.2149 32.9561 24.968 33.9555 24.3473C34.9548 23.7265 36.3202 23.9599 37 24.8725M37 18.3783C39.6032 18.3783 41.7093 20.4423 41.7093 22.9936M37 14.686C41.6831 14.686 45.4767 18.4039 45.4767 22.9936M37 11C43.7631 11 49.2442 16.3718 49.2442 23M38.0733 36.9569L21.1164 20C15.6279 25.4884 15.6279 34.3952 21.1164 39.8837C26.6048 45.3721 35.5115 45.3721 41 39.8837M32 30L34 28M19 43L15 53H27L25 43"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramGroundStation.displayName = "Pictogram.GroundStation";
