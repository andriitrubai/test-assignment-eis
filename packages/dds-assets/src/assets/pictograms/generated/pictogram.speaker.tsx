import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSpeaker = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M49.0001 29H53.0001M49.0001 23.0001L51.0001 21.0001M49.0001 37.0001L51.0001 39.0001M18.5671 23.5243H11V35.6464H18.5671L23.1707 23.5793C30.9573 23.1525 38.7073 20.6403 45.6036 17V42.2318C38.7073 38.5855 32.7927 35.4269 25 35L28 49H22.693L20 42.0031"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSpeaker.displayName = "Pictogram.Speaker";
