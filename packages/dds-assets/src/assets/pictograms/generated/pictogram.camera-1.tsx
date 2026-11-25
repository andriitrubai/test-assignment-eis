import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCamera1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M22.3411 32.035C23.5327 31.3217 24.507 30.2937 25.1519 29.063C25.9229 30.3007 27.0093 31.3287 28.2921 32.035M45 38.9984L53 42V30L45 33.0016V35.0027M37.1703 61.5466C51.2736 59.0968 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M41 32.035H36.5771C39.2126 30.5734 41 27.7763 41 24.5525C41 19.8322 37.1589 16 32.4276 16C28.8879 16 25.8458 18.1469 24.5421 21.2028C23.1752 19.3497 20.9813 18.1399 18.5 18.1399C14.3575 18.1399 11 21.4895 11 25.6224C11 28.3496 12.465 30.7273 14.6519 32.035H11V47H41V32.035Z"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCamera1.displayName = "Pictogram.Camera1";
