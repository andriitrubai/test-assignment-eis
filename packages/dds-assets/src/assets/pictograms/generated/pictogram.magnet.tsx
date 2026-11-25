import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMagnet = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M39.6118 33.4554L44.4927 28.5745C44.4927 28.5745 37.2461 21.3279 33.9922 18.074C30.7382 14.8201 23.7406 13.0769 18.4115 18.406M28.5717 44.4872L33.4526 39.6063C33.4526 39.6063 26.2724 32.4261 23.7822 29.9359C21.6737 27.8275 22.8359 25.3455 24.0976 24.0921C25.3593 22.8387 27.833 21.6683 29.9414 23.7767C32.4316 26.2669 37.8437 31.6791 37.8437 31.6791M18.4032 18.406C13.0741 23.7352 14.8255 30.7411 18.0712 33.9867C21.3251 37.2406 26.8036 42.7191 26.8036 42.7191M24.4379 40.3534L27.559 37.2406M35.4779 29.3216L38.5908 26.2005M33.7348 44.0223L35.478 47.2596L37.3955 45.3422L39.1387 48.9198M43.5962 34.161L45.3394 37.3983L47.2652 35.4808L49.0001 39.0584"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMagnet.displayName = "Pictogram.Magnet";
