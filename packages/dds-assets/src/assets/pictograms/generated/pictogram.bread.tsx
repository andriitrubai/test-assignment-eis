import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBread = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M21.6623 31C15.8014 31 11 35.7558 11 41.5821V43.6284C11 46.5842 13.4341 49 16.4123 49H47.5877C50.5659 49 53 46.5842 53 43.6284V41.5821C53 35.7653 48.2082 31 42.3377 31M33.0108 27C32.9204 25.9059 33.3998 24.8409 34.3225 24.0664C35.6612 22.953 36.5839 21.5394 37 20M29.2029 27C28.6231 24.6895 29.3052 22.2597 31.0018 20.5783C33.6618 17.9315 33.6703 13.6468 31.0018 11M42 31C38.0869 31 34.1738 35.5455 35.152 41M29 31C25.0869 31 21.1738 35.5455 22.152 41M36 31C32.0869 31 28.1738 35.5455 29.152 41"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBread.displayName = "Pictogram.Bread";
