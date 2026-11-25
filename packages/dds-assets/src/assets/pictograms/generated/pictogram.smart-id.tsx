import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSmartId = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M36.993 33V52.6113L37 52.6583C35.7123 52.8794 34.3894 53 33.0314 53C20.8652 53 11 43.6055 11 32.0199C11 25.0109 14.6097 18.806 20.1475 15M27.007 40.2756V11.3885L27 11.3417C28.2877 11.1206 29.6105 11 30.9685 11C43.1347 11 53 20.3945 53 31.9801C53 38.9891 49.3903 45.194 43.8525 49M37 23V25"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSmartId.displayName = "Pictogram.SmartId";
