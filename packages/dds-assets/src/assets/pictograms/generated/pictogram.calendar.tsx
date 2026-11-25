import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCalendar = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62M49 15V49H15V15H44.7587M23.5 19V20M40.5 19V20M24 30H32L27.0164 34.9899H28C30.2295 34.9899 32 36.7626 32 38.9949C32 41.2273 30.2295 43 28 43C25.7705 43 24 41.2273 24 38.9949M36 33.9849L40 30V43M19 24H49"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCalendar.displayName = "Pictogram.Calendar";
