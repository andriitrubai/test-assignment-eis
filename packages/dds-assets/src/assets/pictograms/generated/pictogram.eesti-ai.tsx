import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramEestiAi = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M38.93 35.9969C37.9603 37.6782 36.4124 38.9497 34.5748 39.5743C32.7371 40.199 30.735 40.1343 28.9416 39.3922C27.1481 38.6502 25.6855 37.2814 24.8264 35.541C23.9673 33.8005 23.7702 31.8071 24.2719 29.9322C24.7736 28.0572 25.9399 26.4286 27.5533 25.3497C29.1668 24.2708 31.1174 23.8154 33.0419 24.0681C34.9663 24.3209 36.7331 25.2646 38.0133 26.7235C39.2934 28.1824 39.9996 30.057 40.0001 31.9979H28.9416M21.5002 13.8135L23.5002 17.2776M10.0457 31.9737L14.5098 31.7058M21.0457 51.0263L23.5098 47.2942M42.5002 50.1865L40.5002 46.7224M53.9547 32.0263L49.4906 32.2942M43 25L41.5 19.5L37 18L41.5 16.5L43 11L44.5 16.5L49 18L44.5 19.5"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramEestiAi.displayName = "Pictogram.EestiAi";
