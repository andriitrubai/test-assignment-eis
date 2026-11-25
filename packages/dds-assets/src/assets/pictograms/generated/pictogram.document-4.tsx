import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramDocument4 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M44.6602 47C42.0569 46.8253 40 44.6551 40 42.0068C40 39.2436 42.236 37 45 37C47.764 37 50 39.239 50 42.0068C50 43.8919 48.9624 45.5287 47.4288 46.3839M38 53L41 49M37.1703 61.5466C51.2737 59.0968 62 46.8003 62 31.9999C62 15.4332 48.5667 2 32 2C15.4333 2 2 15.4332 2 31.9999C2 48.5666 15.4333 62 32 62M34 53H17V11H39.502C42.4293 13.7323 47 18 47 18V33M39 25H23M39 29H23M39 33H23M33 37H23M39 11V19H43"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramDocument4.displayName = "Pictogram.Document4";
