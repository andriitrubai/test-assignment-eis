import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramWifi = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62M34 47.1196C32.8535 48.2935 31.0064 48.2935 29.8599 47.1196C28.7134 45.9457 28.7134 44.0543 29.8599 42.8804C31.0064 41.7065 32.8535 41.7065 34 42.8804M25 38C28.8889 34 35.1111 34 39 38M20 32C26.6015 25.3333 37.3985 25.3333 44 32M14 27C23.9288 16.3333 40.0712 16.3333 50 27"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramWifi.displayName = "Pictogram.Wifi";
