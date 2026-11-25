import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramDocument1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M47 53H17V11H39.502C42.4293 13.7323 47 18 47 18V49M39 25H23M39 29H23M39 33H23M33 37H23M39 11V19H43M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4334 48.5667 2 32 2C15.4334 2 2 15.4334 2 32C2 48.5667 15.4334 62 32 62M33 43L35 45L39 41"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramDocument1.displayName = "Pictogram.Document1";
