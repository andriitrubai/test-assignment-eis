import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBike = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62M47 37H34.0357L25 28M18 37L21.9907 24L35.9907 27.005L39 28.9648M34 22L40 23M21.9672 24L23.0164 20.9935L20 20.0131L21.9672 14.9804L24 14M34 41.5H31M20.3607 29.1983C23.6393 30.1901 26 33.2975 26 36.9339C26 41.4298 22.3934 45 18 45C13.541 45 10 41.3636 10 36.9339C10 33.0331 12.6885 29.7934 16.2951 29M35 32L34 37M39 37C39 32.541 42.6066 29 47 29C51.3934 29 55 32.6066 55 37C55 41.459 51.3934 45 47 45C43.9836 45 41.3607 43.3607 39.9836 40.8689"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBike.displayName = "Pictogram.Bike";
