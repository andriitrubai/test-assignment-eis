import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSlipperyRoad = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17.0007 29.9291V32.0663C17.0007 32.8723 16.7982 33 16.0335 33H12.4062C11.6503 33 11.0264 32.3515 11.0264 31.5548L11 23.0597C11 22.5687 11.1582 22.087 11.4483 21.6979L15.3067 16.51C16.0187 15.5558 17.1087 15 18.2513 15H30.0818C31.2684 15 32.3846 15.5929 33.0877 16.5934L36.6035 21.5775C36.8672 21.9573 37.0166 22.4112 37.0166 22.8837V31.3047C37.0166 32.1107 36.3733 33.0334 35.6086 33.0334H32.0206C31.256 33.0334 30.9997 32.8511 30.9997 32.0451V29.0089H33.976M14 29H28M11.0076 37.0257C11.0076 43.6092 28.9984 39.2919 28.9984 44.2251C28.9984 49.1583 8.76575 42.2357 20.9803 52.9893M35.0166 37.0257C35.0166 43.6092 53.0074 39.2919 53.0074 44.2251C53.0074 49.1583 32.7748 42.2357 44.9893 52.9893M12 22H36M14 26H18M31 26H36"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSlipperyRoad.displayName = "Pictogram.SlipperyRoad";
