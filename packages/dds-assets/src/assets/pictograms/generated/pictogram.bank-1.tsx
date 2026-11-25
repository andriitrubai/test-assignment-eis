import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBank1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17.2069 24H49L50 22L31.9655 15L14 22M19 42V28H23V39M41 42V28H45V39M30 42V28H34V39M13 49H17V46H47V49H51M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBank1.displayName = "Pictogram.Bank1";
