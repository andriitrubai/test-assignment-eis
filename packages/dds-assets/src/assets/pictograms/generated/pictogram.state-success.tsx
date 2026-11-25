import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramStateSuccess = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62M20.125 31.2083L28.8333 39.9167L36.75 32M40.7083 28.0417L44.6667 24.0833"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramStateSuccess.displayName = "Pictogram.StateSuccess";
