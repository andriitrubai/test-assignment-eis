import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSearch2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M40.3471 14.067C49.1468 19.7784 51.6461 31.548 45.9345 40.3474C40.2228 49.1468 28.4527 51.646 19.6529 45.9346C10.8532 40.2232 8.35387 28.4535 14.0655 19.6541C18.7108 12.5034 27.347 9.51358 35.1458 11.7052M44 48L49 53M21.9492 28C21.9492 22.48 26.4227 18 31.9492 18C37.4757 18 41.9492 22.4735 41.9492 28C41.9492 33.5199 37.4757 38 31.9492 38C28.4959 38 25.4548 36.2537 23.6562 33.5919M21 42C24.3788 39.4872 28.57 38 33.1161 38C35.9147 38 38.5768 38.5636 41 39.5823"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSearch2.displayName = "Pictogram.Search2";
