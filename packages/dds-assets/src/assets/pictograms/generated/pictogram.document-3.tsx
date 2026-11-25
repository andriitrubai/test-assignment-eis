import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramDocument3 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M47 53H17V11H39.502C42.4293 13.7323 47 18 47 18V48.3367M23 42V24H31M39 39V24H31M31 24V39M39 28H23M35 32H23M33 36H23M39 11V19H43M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4334 48.5667 2 32 2C15.4334 2 2 15.4334 2 32C2 48.5667 15.4334 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramDocument3.displayName = "Pictogram.Document3";
