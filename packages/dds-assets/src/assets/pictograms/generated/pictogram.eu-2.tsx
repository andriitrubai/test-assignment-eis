import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramEu2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M44 34.7613L36.2355 26.9968L44 19.2323M39.7678 15L32.0032 22.7645L24.2387 15M20 19.2323L27.7645 26.9968L20 34.7613M24.2388 39L32.0033 31.2354L39.7678 39M30.3475 53.2834H26.2058V45H30.3475M38.624 50.2854V45M33.4536 45V50.2854M26.2058 49.1417L29.312 49.1485M38.6239 50.6915C38.6239 52.1195 37.4667 53.2767 36.0387 53.2767C34.6108 53.2767 33.4536 52.1195 33.4536 50.6915"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramEu2.displayName = "Pictogram.Eu2";
