import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCloud = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4334 2 2 15.4333 2 32C2 48.5666 15.4334 62 32 62M18.4627 44C14.353 44 11 40.9463 11 36.5579C11 32.8031 13.4592 29.7494 17 29.7494M18.6083 43.9995H42.1276C48.0572 43.9995 53 40.9463 53 34.8389C53 28.7315 46 23.6421 41 27.7137C40.9998 21.6063 31 16.5168 24.4244 23.0562C20.8353 26.6255 20.8763 32.5233 24.4244 36.1349"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCloud.displayName = "Pictogram.Cloud";
