import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramPrint = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M42.9999 41.0001V49.0001H20.9999V41.0001M48.9999 31V45H42.9999M20.6803 45.0001H14.9999V23.0001H48.9999V25M20.9999 35H42.9999M24.9999 45.0001H38.9999M24.9999 41.0001H38.9999M20.9999 29.0001H22.9999M28.9999 29.0001H30.9999M44.9999 17V15.0001H18.9999V23.0001"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramPrint.displayName = "Pictogram.Print";
