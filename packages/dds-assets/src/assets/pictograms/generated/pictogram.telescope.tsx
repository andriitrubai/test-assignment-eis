import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramTelescope = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M13.3986 23.4711L26.3758 29.2941L29.9598 21.8969L14.584 15L11 22.3971M29.2319 29.4276L38.3548 33.543L41.0445 27.9936L29.5092 22.8175M50.6527 32.3091L47.963 37.8519M53.0512 33.3828L50.3685 38.9324M50.202 33.2294L40.5939 28.9205M41.2109 33.6766L48.4135 36.9316M31.9494 30.7683V53M22.9304 51.079L31.9494 30.7683L40.9613 51.079M31.9493 46.0696L28.497 45.0491M34.5975 45.1425L37.7795 44.0284"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramTelescope.displayName = "Pictogram.Telescope";
