import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramNarvaKreenholm = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M25 53V19H39V53M32 9V10.6029M35 33H29V24M43 11H21M41 15H23M35 24V32.6787M32 24V32.6787M39 15V16M25 15V16M40 11V12M23 11V12M11 39V44.1809M53 39V41H39M31 41V43M45 45V47M51 45V47M17.0708 43.2566V44.9339M31 49V51M21 37L11 42"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramNarvaKreenholm.displayName = "Pictogram.NarvaKreenholm";
