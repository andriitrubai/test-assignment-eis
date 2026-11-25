import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHomeRenovation6 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M21.9914 49.0491V14.9509H42.0086V49.0491H26.2645M29.8139 28.8811C31.5489 29.5848 33.621 29.4326 35.2668 28.2916C37.7652 26.561 38.3303 23.2139 36.5259 20.8177C34.7215 18.4216 31.2316 17.8796 28.7332 19.6101C26.2348 21.3407 25.6697 24.6878 27.4741 27.084M37.438 34.9382C37.5867 35.1854 37.904 35.309 38.2014 35.2044C38.5286 35.0903 38.6972 34.7385 38.5782 34.4247C38.4592 34.1109 38.0924 33.9493 37.7652 34.0634C37.6066 34.1204 37.4876 34.225 37.4182 34.3487M34.1762 34.6434H38.142"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHomeRenovation6.displayName = "Pictogram.HomeRenovation6";
