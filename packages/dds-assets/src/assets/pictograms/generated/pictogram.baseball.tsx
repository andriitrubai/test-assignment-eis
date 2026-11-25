import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBaseball = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62L32 7M49 51C44.6178 45.7893 42 39.1806 42 32C42 24.8194 44.6178 18.2107 49 13M15 51C19.3822 45.7893 22 39.1806 22 32C22 24.8194 19.3822 18.2107 15 13M2 34L58 34"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBaseball.displayName = "Pictogram.Baseball";
