import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHappyFace = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M50.1822 42.5036C46.5533 48.7783 39.7654 53 31.9943 53C20.3991 53 10.9943 43.6025 10.9943 32C10.9943 20.3976 20.3919 11 31.9943 11C43.5967 11 52.9943 20.3976 52.9943 32C52.9943 32 44.0001 37 34.0001 37C25.0001 37 20.3158 34.6747 16.0001 32M37.1703 61.5466C51.2736 59.0968 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4334 2 2 15.4333 2 32C2 48.5666 15.4334 62 32 62M28 24V25M37 24V25.0354"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHappyFace.displayName = "Pictogram.HappyFace";
