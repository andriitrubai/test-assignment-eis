import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMobileHealth = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M43 19V50.2589C43 51.7698 41.8654 53 40.4596 53H23.5404C22.1401 53 21 51.7758 21 50.2589V13.7411C21 12.2302 22.1346 11 23.5404 11H40.4596C41.8599 11 43 12.2242 43 13.7411V15M37.1731 61.5399C51.2748 59.0903 62 46.7953 62 31.9966C62 15.4318 48.5682 2 32.0034 2C15.4386 2 2 15.4318 2 31.9966C2 48.5614 15.4318 61.9933 31.9966 61.9933M33 15H31M32 50.5V53M28.5 34.8818L26.1622 32.544C24.6264 31.0275 24.5989 28.3667 26.1622 27.0485C28.0963 25.1556 30.5944 26.082 32.0052 27.8C33.417 26.0807 35.7083 25.3445 37.8481 27.0485C39.384 28.565 39.384 31.0247 37.8481 32.544L32.0052 38M21 47H37"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMobileHealth.displayName = "Pictogram.MobileHealth";
