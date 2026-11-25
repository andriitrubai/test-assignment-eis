import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSolarPanel1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M38 21.962C38 19.2278 40.2449 17 43 17C45.7551 17 48 19.2278 48 21.962C48 23.1772 47.5918 24.1899 46.8775 25M43 11V13.5M51 22H53M33 22H35M50.4 14.8999L48.5 16.7999M35 15L36.9 16.9M51 29L49 27M41 44.9998H53L44.3008 25.7998H30.5008L29.3008 28.8998M45 37H37M37 26V53M34.2008 25.7998L33.1008 30.8998M40.8008 25.7998L44 40.9998M33 45H11V33H20M31 31H41.1992M24 31H25.9993C27.4425 33.883 30.2045 35.5396 33.3688 33.5L28 28L24 26M12.7 27.1L11 25.4L18.4 18L22.2 21.9L14.8 29.2M31 53H43M26 41.3194C25.3 42 24.3 42 24.3 42C23 42 22 41.0278 22 39.7639V37.2361C22 35.9722 23 35 24.3 35C24.3 35 25.3 35 26 35.6806M21 37.5278H24.3M21 39.375H24.3M37.1473 61.5841C51.2894 59.0884 62 46.818 62 32.052C62 15.5182 48.5858 2 31.948 2C15.3102 2 2 15.4142 2 31.948C2 48.4818 15.4142 62 32.052 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSolarPanel1.displayName = "Pictogram.SolarPanel1";
