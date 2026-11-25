import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramRockAndRoll = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M26.9598 37L26.6985 36.9366C25.7186 36.8099 25 35.9859 25 35.0352V29.9648C25 28.8873 25.9146 28 27.0251 28H38M25.9565 28V17.5584C25.9565 16.1445 24.8478 15 23.4783 15C22.1087 15 21 16.1445 21 17.5584V42.8059C21 46.2396 23.6739 49 27 49M38.0435 29.4673V13.6991C38.0435 12.2075 39.1522 11 40.5217 11C41.8913 11 43 12.2075 43 13.6991V42.4654C43 46.0878 40.3261 49 37 49M31.4937 42.8352C31.4937 41.1422 32.9142 39.7201 34.6053 39.7201L30.2085 35.3182C29.3968 34.5056 29.3968 33.2189 30.2085 32.4063L31.6967 30.9164L40.2874 36.2663M24 49V53M39 49V53M37.1747 61.5937C51.2446 59.1558 62 46.8307 62 32C62 15.4086 48.6065 2 32.0338 2C15.4611 2 2 15.4763 2 32C2 48.5237 15.3935 62 31.9662 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramRockAndRoll.displayName = "Pictogram.RockAndRoll";
