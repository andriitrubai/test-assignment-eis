import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramGazebo = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M14 41H21M25 41H33M39 41H47M13.7433 33.8535H50.4903M11 27H42M22 45H53M11 45H18M49 49H53M27 49H37M15 53H23M41 53H49M11 49H15M13.0001 27L32.1168 21.4353L51.0001 27M51 31V45M39 31V45M45 31V33M25 31V45M19 31V33M32 11V13M13 31V45M29 22V17M35 19V17M27 17H37"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramGazebo.displayName = "Pictogram.Gazebo";
