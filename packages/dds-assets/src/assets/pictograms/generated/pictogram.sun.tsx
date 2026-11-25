import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSun = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M44 32C44 38.6278 38.6278 44 32 44C25.3722 44 20 38.6278 20 32C20 25.3722 25.3722 20 32 20C36.1379 20 39.7907 22.0975 41.9453 25.2866M32 11V15M53 23L49 25M11 43.2358L15 41.2358M49.0635 41L52.9365 43.2361M14.9365 25.2358L11.0635 22.9998M32 49V53M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4334 2 2 15.4333 2 32C2 48.5666 15.4334 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSun.displayName = "Pictogram.Sun";
