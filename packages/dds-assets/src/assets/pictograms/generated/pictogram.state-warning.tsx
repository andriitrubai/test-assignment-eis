import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramStateWarning = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62M32 44.6667V41.5M32 35.1667V19.3333"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramStateWarning.displayName = "Pictogram.StateWarning";
