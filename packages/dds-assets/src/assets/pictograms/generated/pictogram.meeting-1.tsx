import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMeeting1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M28.0791 29.7877C27.6435 27.6206 29.051 25.5092 31.2125 25.0791C33.3795 24.6435 35.4908 26.051 35.9209 28.2126C36.3565 30.3797 34.949 32.491 32.7875 32.921C31.4806 33.1835 30.1904 32.7758 29.28 31.9324M39 39.5862C39 39.5862 36.3693 37 32 37C27.6307 37 25 39.5862 25 39.5862V43M49 43V21H15V43H43M11 49H53"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMeeting1.displayName = "Pictogram.Meeting1";
