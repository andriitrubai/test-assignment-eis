import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMicroscope = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M29 27V19H21V39H29M22.4027 15H28.0073M23 43H27M17 48.9998H47M40.5124 49C48.4835 42.3333 45.749 29 33 29M27 31C27 32 27.5 33 29 33H32C41.3629 33 40.5272 45.4186 33.505 49"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMicroscope.displayName = "Pictogram.Microscope";
