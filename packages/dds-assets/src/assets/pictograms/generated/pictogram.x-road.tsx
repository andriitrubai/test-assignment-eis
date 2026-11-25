import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramXRoad = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M44 39.7613L36.2355 31.9967L44 24.2322M39.7677 20L32.0032 27.7645L24.2387 20M20 24.2322L27.7645 31.9967L20 39.7613M24.2387 44L32.0032 36.2355L39.7677 44"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramXRoad.displayName = "Pictogram.XRoad";
