import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBriefcase3 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M35 43H49M35 47H45.3473M39 25H53M39 29H49.3406M15 27V19H33V31H28.0011M27.2057 15H21V18.5M29 49.1315H11V37.1315H29V43.1315M23.3121 33H17.1064V37.1417"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBriefcase3.displayName = "Pictogram.Briefcase3";
