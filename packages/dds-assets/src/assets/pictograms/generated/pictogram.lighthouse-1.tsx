import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramLighthouse1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M36.997 60.5588C50.6238 58.1876 60.999 46.3117 60.999 31.9945C60.999 15.9865 48.0125 3 31.9945 3C15.9765 3 3 15.9865 3 31.9945C3 48.0025 15.9865 60.989 31.9945 60.989M24 53V49H33M34 14V13C34 13 33.9328 11 32 11C30.0183 11 30 13 30 13V17M29.1128 53H40L39.9992 49H36.9992L35.2159 18H28.7927L26.9992 45M32 28V29.06M31.9941 35V36.06M32 42V43.06M40 13L43 11M40 19L43 21M47 16H40M24 13L21 11M24.0615 19L21 21M17 16H24"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramLighthouse1.displayName = "Pictogram.Lighthouse1";
