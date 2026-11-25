import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramExclamationMarkWide = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M32.0033 49H28V27H36V49M36 19.0001C36 16.7909 34.2091 15 32 15C29.7908 15 28 16.7909 28 19.0001C28 21.2092 29.7908 23 32 23C32.7255 23 33.4118 22.804 34 22.4642M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4334 48.5666 2 32 2C15.4333 2 2 15.4334 2 32C2 48.5667 15.4333 62.0001 32 62.0001"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramExclamationMarkWide.displayName = "Pictogram.ExclamationMarkWide";
