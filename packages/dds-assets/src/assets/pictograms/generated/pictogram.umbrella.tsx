import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramUmbrella = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M32 49.1634C32 51.2823 30.2091 53.0001 28 53.0001C25.7909 53.0001 24 51.2823 24 49.1634M32 48.9999L32 10.9999M18.0133 31.9858C16.8439 29.4365 14.0926 28.2788 11.0281 28.9394C17.519 15.7613 27.7046 14.2288 32 14.728C36.2955 14.2288 46.481 15.7614 52.972 28.9395C49.9074 28.2789 47.1562 29.4366 45.9867 31.9859M28.9996 31.9905C26.1787 30.6756 24.4332 30.6564 21.9999 32.6998C21.87 24.7117 25 17.1997 31.9999 14.6997C38.9998 17.1997 42.13 24.7117 42.0002 32.6998C39.5668 30.6564 37.8214 30.6756 35.0004 31.9905"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramUmbrella.displayName = "Pictogram.Umbrella";
