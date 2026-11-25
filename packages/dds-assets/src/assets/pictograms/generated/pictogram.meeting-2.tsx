import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMeeting2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M28.0791 25.7877C27.6435 23.6206 29.051 21.5092 31.2125 21.0791C33.3795 20.6435 35.4908 22.051 35.9209 24.2126C36.3565 26.3797 34.949 28.491 32.7875 28.921C31.4806 29.1835 30.1904 28.7758 29.28 27.9324M39 37V34.7242C39 34.7242 36.3693 33 32 33C27.6307 33 25 34.7242 25 34.7242V37M21 49V41H43V49M15 45V15H49V45"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMeeting2.displayName = "Pictogram.Meeting2";
