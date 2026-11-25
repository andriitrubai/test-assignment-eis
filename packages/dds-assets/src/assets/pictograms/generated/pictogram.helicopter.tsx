import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHelicopter = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32.0001C62 15.4334 48.5667 2 32 2C15.4333 2 2 15.4334 2 32.0001C2 48.5667 15.4333 61.9999 32 61.9999M41 39L32 41L23 39M32 41V21M15.0001 14.9999L49 15M29 21H37.1899C44.3508 21 45 30 45 30V42C45 42 45 43 44 44C43 45 42 45 42 45H22.25C20.0613 44.669 19.349 44.0373 19 42V28.8663C19 28.8663 18.9727 21 25 21M25 46L21 53H17M39 46L43 53H47M23 51H35M35 21V18H30M27 27L19 35.5M28 32L25 35"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHelicopter.displayName = "Pictogram.Helicopter";
