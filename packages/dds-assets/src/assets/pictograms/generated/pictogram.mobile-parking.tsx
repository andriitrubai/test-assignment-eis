import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMobileParking = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M27 42V22H32.8342C35.1352 22 37 24.6858 37 28C37 31.3141 35.1352 34 32.8342 34H30.6364M37.1731 61.5399C51.2748 59.0903 62 46.7953 62 31.9966C62 15.4318 48.5682 2 32.0034 2C15.4386 2 2 15.4318 2 31.9966C2 48.5614 15.4318 61.9933 31.9966 61.9933M43 19V50.2589C43 51.7698 41.8654 53 40.4596 53H23.5404C22.1401 53 21 51.7758 21 50.2589V13.7411C21 12.2302 22.1346 11 23.5404 11H40.4596C41.8599 11 43 12.2242 43 13.7411V15M33 15H31M21 47H37M32 50.5V53"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMobileParking.displayName = "Pictogram.MobileParking";
