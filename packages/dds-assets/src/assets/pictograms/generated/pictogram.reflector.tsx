import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramReflector = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M48 32L40.2483 45H24.7517L17 32L24.7517 19H40.2483L45.0331 27.0317M32.0067 2.00677V14.0866M34 15H30M32 53V50M53 44L50 42M53 20L50 22M11 20L14 22M11 44L14 42M26.8297 2.45336C12.7264 4.90317 2 17.1996 2 32C2 48.5666 15.4333 61.9999 32 61.9999C48.5666 61.9999 62 48.5666 62 32C62 15.4333 48.5666 2 32 2"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramReflector.displayName = "Pictogram.Reflector";
