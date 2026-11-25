import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramStateError = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62M43.0833 43.0833L20.9167 20.9167M20.9167 43.0833L27.25 36.75M36.75 27.25L43.0833 20.9167"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramStateError.displayName = "Pictogram.StateError";
