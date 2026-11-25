import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSadFace = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4334 2 2 15.4333 2 32C2 48.5666 15.4334 62 32 62M28 24V25M37 24V25.0354M52.6826 28.3808C50.9677 18.5085 42.3602 11 32 11C20.4033 11 11 20.4033 11 32C11 43.5967 20.4033 53 32 53C42.2288 53 50.7513 45.684 52.6194 36C39.7818 30.1777 28.9417 29.1431 18 36"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSadFace.displayName = "Pictogram.SadFace";
