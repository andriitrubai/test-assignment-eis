import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramPlant = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4334 2 2 15.4333 2 32C2 48.5667 15.4334 62 32 62M33.0001 52.9999C33.0001 46.4999 33.9478 34.8289 22.3321 23.2998M34.0001 35C41.5462 23.1202 21.8668 15.0241 14.0001 14C16.9267 16.5536 16.2136 23.3034 15.9276 27.8695C15.5684 33.6696 20.7498 43.3496 30.667 38.3413M28.0001 25C28.0001 25 28.0001 28.0656 28.0001 30M22.0001 33L29.5001 34M33.0001 48C35.6147 43.5146 38.873 37.3776 48.4667 33M41.5361 41.833C46.1465 44.3512 49.8388 40.3969 50.9964 37.2976C52.1074 34.3318 53.6176 30.3441 56.1656 29.5493C48.1157 27.1379 44.1507 28.1532 41.4364 30.0168C39.3607 31.4396 36.3803 34.913 38.5624 39.4751M46.0001 31L44.5665 34.9M45.0001 39L41.0001 38"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramPlant.displayName = "Pictogram.Plant";
