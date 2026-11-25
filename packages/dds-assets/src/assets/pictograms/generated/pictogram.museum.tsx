import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMuseum = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8003 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M27 32V20.6667C27 17.2625 24.4414 15 21.0805 15C17.7258 15 15 17.7596 15 21.1701C15 24.5743 17.8328 27.2778 21.1937 27.2778H23.1292M31 27H43C46.6044 27 49 24.4414 49 21.0805C49 17.7258 46.078 15 42.467 15C38.8625 15 36 17.8328 36 21.1937V23.1292M33 36H21C17.3956 36 15 38.7718 15 42.4128C15 46.0471 17.922 49 21.533 49C25.1375 49 28 45.9311 28 42.2901V40.1934M37 31V43C37 46.6044 39.5586 49 42.9195 49C46.2742 49 49 46.078 49 42.467C49 38.8625 46.1672 36 42.8063 36H40.8708"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMuseum.displayName = "Pictogram.Museum";
