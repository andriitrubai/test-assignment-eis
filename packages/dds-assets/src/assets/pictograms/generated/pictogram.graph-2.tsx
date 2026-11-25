import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramGraph2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M49.0003 49H15.0003V15M21 45V28H25V34M31 45V33.0287H35V39M40.9996 45V22H44.9996V29M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4334 48.5667 2 32 2C15.4333 2 2 15.4334 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramGraph2.displayName = "Pictogram.Graph2";
