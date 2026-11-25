import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowSwitch = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M35 21L41.3121 15L47 21M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4334 48.5666 2 32 2C15.4333 2 2 15.4334 2 32C2 48.5667 15.4333 61.9999 32 61.9999M17 21L23.2057 15L29 21M23 21V28C23 31.4311 24.5757 34.0886 28 34.0886H36C39.4311 34.0886 41 36.5757 41 40V49M24 37C24 37 23 38 23 40V49M41 21V28C41 30 40 31 40 31"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowSwitch.displayName = "Pictogram.ArrowSwitch";
