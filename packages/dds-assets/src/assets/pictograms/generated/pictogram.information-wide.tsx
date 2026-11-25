import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramInformationWide = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M31.0025 37H29.0008L28 15H36L34.9992 37M32 49C29.7872 49 28 47.2062 28 45C28 42.7938 29.7938 41 32 41C34.2128 41 36 42.7938 36 45M37.1703 61.5466C51.2736 59.0968 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 61.9999 32 61.9999"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramInformationWide.displayName = "Pictogram.InformationWide";
