import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramChip = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1986 61.5461C44.813 60.2063 51.6162 55.9786 56.1892 49.7448C60.7623 43.5109 62.7521 35.7522 61.7436 28.0869C60.7351 20.4215 56.8063 13.4415 50.7764 8.60257C44.7466 3.76363 37.0814 1.43943 29.3796 2.11473C21.6778 2.79002 14.534 6.41267 9.43831 12.2271C4.34258 18.0415 1.68834 25.5988 2.0292 33.3226C2.37005 41.0465 5.67967 48.3405 11.2678 53.6835C16.8559 59.0264 24.291 62.0057 32.0224 61.9999M38 45H21V33H43V45M49 19L40 11H15V19H21V25H15V53H21V51H27V53H37V51H43V53H49V47.5V39H47V33H49V25M35 37L39 41M37 39L35 41M39 37L38.8049 37.1951M25 37L29 41M27.1951 39.1951L25 41M29 37L28.8049 37.1951M27 19V25M39 19V25M33 19V25"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramChip.displayName = "Pictogram.Chip";
