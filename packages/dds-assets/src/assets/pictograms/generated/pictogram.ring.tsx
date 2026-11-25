import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramRing = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M40.5848 14.9225C41.0924 14.0427 42.2225 13.7382 43.1023 14.2457C43.4813 14.4623 43.7587 14.8007 43.9008 15.1797M41.1601 24.1194L35.6784 20.9659L38.8321 15.4842L44.3137 18.6378M47.6906 35.563C47.359 38.7775 46.0258 41.965 43.5828 44.6855C39.4411 49.2941 32.7617 51.0131 26.8943 49.0099C16.0259 45.2946 12.4594 32.0102 20.0119 23.3479C24.0182 18.7596 30.5014 16.8714 36.3281 18.6445C41.4307 20.201 45.0039 23.8283 46.689 28.1459M21.3992 27.889C23.7204 23.8488 28.1192 21.7442 32.4774 22.157"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramRing.displayName = "Pictogram.Ring";
