import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramFood = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M45 49V11C45 11 37 18.5 37 24C37 27.1271 37.9698 29.2844 38.8066 30.5638C39.4564 31.5573 40 32.6864 40 33.8735V50C40 50 40 53 43 53M27 12V19M23 12V19M25 53C22.0001 53 22 50 22 50V26L20.7812 25.2994C19.5775 24.4969 18.9009 23.1069 19.0118 21.6644L20 11M28 50V26L29.2188 25.2994C30.4225 24.4969 31.0991 23.1069 30.9882 21.6644L30 11M37.1986 61.5461C44.813 60.2063 51.6162 55.9786 56.1892 49.7448C60.7623 43.5109 62.7521 35.7522 61.7436 28.0869C60.7351 20.4215 56.8063 13.4415 50.7764 8.60257C44.7466 3.76363 37.0814 1.43943 29.3796 2.11473C21.6778 2.79002 14.534 6.41267 9.43831 12.2271C4.34258 18.0415 1.68834 25.5988 2.0292 33.3226C2.37005 41.0465 5.67967 48.3405 11.2678 53.6835C16.8559 59.0264 24.291 62.0057 32.0224 61.9999"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramFood.displayName = "Pictogram.Food";
