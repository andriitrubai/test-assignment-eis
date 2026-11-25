import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramArrowLoop1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M31 35.111C29.2379 40.3574 23.4459 43.2191 18.0653 41.501C12.6846 39.7829 9.74967 34.1354 11.5117 28.889C13.2738 23.6426 19.0658 20.7809 24.4465 22.499C26.1585 23.0464 27.6204 23.9894 28.7655 25.1926M33 28.8839C34.7621 23.6376 40.5541 20.7815 45.9347 22.4995C51.3154 24.2176 54.2503 29.8649 52.4883 35.1112C50.7262 40.3575 44.9342 43.2191 39.5535 41.501M39 38H35V42"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramArrowLoop1.displayName = "Pictogram.ArrowLoop1";
