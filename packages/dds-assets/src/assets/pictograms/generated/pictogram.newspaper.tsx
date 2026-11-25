import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramNewspaper = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M13.1772 23H11V46C11 48 12.5251 49 14 49C15.4749 49 17 48 17 46V15H53L52.8595 49H23M37 38H47M37 33H47M37 43H47M31 38V33H23V43H31M47 27H23M47 21H23"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramNewspaper.displayName = "Pictogram.Newspaper";
