import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramGolf = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37 62C51.1033 59.5502 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M24.0005 48.6528V11L42.6845 20.1588L27.934 27.2823M27.6 47C31.4667 47.3704 33 48.3624 33 50C33 51.6376 29.1063 53 23.8871 53C18.668 53 15 51.6376 15 50C15 48.7328 16.7719 47.424 20.3323 47M47.3261 47.782C45.8199 49.0424 43.5639 48.8311 42.3036 47.3254C41.0403 45.8167 41.2571 43.5602 42.7602 42.3029C44.2664 41.0426 46.5225 41.2539 47.7827 42.7595C48.4067 43.5062 48.6933 44.557 48.6206 45.4534"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramGolf.displayName = "Pictogram.Golf";
