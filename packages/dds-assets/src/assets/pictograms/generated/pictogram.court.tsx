import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCourt = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17 16H30M30 16C30 17.0968 30.9032 18 32 18C33.0968 18 34 17.0968 34 16H47M30 16C30 14.9032 30.9032 14 32 14M25 37.982C22.972 40.0239 20.6168 42 18 42C15.3832 42 13.028 39.9581 11 37.982L18 20L22.972 33.9641M53 37.982C50.972 40.0239 48.6168 42 46 42C43.3832 42 41.028 39.9581 39 37.982L46 20L50.972 33.9641M32 50V22M39 52L37.6262 50H26.7664L25 52M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCourt.displayName = "Pictogram.Court";
