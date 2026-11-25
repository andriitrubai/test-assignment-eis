import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMobileCheck = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1731 61.5399C51.2748 59.0903 62 46.7953 62 31.9966C62 15.4318 48.5682 2 32.0034 2C15.4386 2 2 15.4318 2 31.9966C2 48.5614 15.4318 61.9933 31.9966 61.9933M25 31.2106L29.5388 39L39 24M43 19V50.2589C43 51.7698 41.8654 53 40.4596 53H23.5404C22.1401 53 21 51.7758 21 50.2589V13.7411C21 12.2302 22.1346 11 23.5404 11H40.4596C41.8599 11 43 12.2242 43 13.7411V15M33 15H31M21 47H37M32 50.5V53"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMobileCheck.displayName = "Pictogram.MobileCheck";
