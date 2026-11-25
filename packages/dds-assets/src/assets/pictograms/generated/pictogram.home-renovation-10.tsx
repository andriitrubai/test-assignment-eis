import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHomeRenovation10 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M44.4813 34.3143L48.9723 35.8523L31.9949 41.709L15.0277 35.8523L19.5701 34.2939M44.4813 41.5766L48.9723 43.1248L31.9949 48.9814L15.0277 43.1248L19.5701 41.5562M27.843 33.3059L15.0277 28.8752L31.9949 23.0186L48.9723 28.8752L31.9949 34.7217M53 25L49.0001 23M11 25L15.0003 23M47.0003 18V15H42.0003V19.5L45 21M19 21L22.25 19.5M28 17L32 15L36.5 17"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHomeRenovation10.displayName = "Pictogram.HomeRenovation10";
