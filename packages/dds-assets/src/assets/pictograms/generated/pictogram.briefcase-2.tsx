import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBriefcase2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M51 30.9782V23H13V47H39M51 30.9782L34.0727 34.5749V37.9755H29.8582V34.5749L16.2473 31.6975M51 30.9782V39M38 20V18C38 16.9032 36.9091 16 35.5844 16H28.4156C27.0909 16 26 16.9032 26 18V23M51 46.1152L43 37V49.5047L47 48.1144L49.0915 53"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBriefcase2.displayName = "Pictogram.Briefcase2";
