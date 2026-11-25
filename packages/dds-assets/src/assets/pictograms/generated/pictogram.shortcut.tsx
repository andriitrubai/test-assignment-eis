import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramShortcut = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M31 19L31.9522 26.8534M24 14.0441C24 14.0441 25.0833 10.5108 28 11.0001C30.9167 11.4894 31 15.0001 31 15.0001M18 24L22 18M32.9531 44.8535L32.001 37.0001M39.9531 49.8094C39.9531 49.8094 38.8698 53.3427 35.9531 52.8534C33.0365 52.3641 32.9531 48.8534 32.9531 48.8534M45.9531 39.8535L41.9531 45.8535M15 36C12.7705 36 11 34.2295 11 32C11 29.7705 12.7705 28 15 28C17.2295 28 19 29.7705 19 32M49 36C46.7705 36 45 34.2295 45 32C45 29.7705 46.7705 28 49 28C51.2295 28 53 29.7705 53 32M37.1748 61.5937C51.2447 59.1558 62 46.8307 62 32C62 15.4086 48.6066 2 32.0339 2C15.4611 2 2 15.4763 2 32C2 48.5237 15.3935 62 31.9662 62M23 32H40M38 28.3428L41 31.9997L38 35.7243"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramShortcut.displayName = "Pictogram.Shortcut";
