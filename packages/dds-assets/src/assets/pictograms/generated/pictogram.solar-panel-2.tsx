import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSolarPanel2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M34 21.962C34 19.2278 36.2449 17 39 17C41.7551 17 44 19.2278 44 21.962C44 23.1772 43.5918 24.1899 42.8775 25M39 11V13.5M47 22H49M29 22H31M46.4 14.8999L44.5 16.7999M31 15L32.9 16.9M47 29L45 27M37.1473 61.5841C51.2894 59.0884 62 46.818 62 32.052C62 15.5182 48.5858 2 31.948 2C15.3102 2 2 15.4142 2 31.948C2 48.4818 15.4142 62 32.052 62M31.948 52.5V50M24 53H40M17 44L42 44M21 34H40M26 30H41M22 39H45M49 49H15L24 26H40L48 45.1667M22 49L28 32.7083M42 49L35 30"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSolarPanel2.displayName = "Pictogram.SolarPanel2";
