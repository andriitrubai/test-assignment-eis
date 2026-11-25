import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramGreenEnergy = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M20.8285 30.9999C17.5825 31.0151 15.0901 28.4795 15.0023 25.4476C14.8624 20.2223 21.1714 15 21.1714 15C21.1714 15 27.1343 20.2223 26.9977 25.4476C26.9622 26.788 26.4127 28.0378 25.4976 29M21 21V37C21 43.6274 26.3726 49 33 49C39.6274 49 45 43.6274 45 37V33M20.9001 27L18.8001 24.9M49 25C49 27.2091 47.2091 29 45 29C42.7909 29 41 27.2091 41 25V19H49V21M43 15V19M47 15V19M45 24V25"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramGreenEnergy.displayName = "Pictogram.GreenEnergy";
