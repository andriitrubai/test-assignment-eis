import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHomeRenovation9 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M53 25L32 15L11 25M15.0003 49H49.0004M15.0003 27V45M48.9995 44.9999V27M43 19.5V15H47.0004V18M34.8526 34.1202C36.7248 35.118 38 37.0628 38 39.2968C38 42.5502 35.317 45.1819 32 45.1819C28.683 45.1819 26 42.5502 26 39.2968C26 37.0483 27.2899 35.089 29.1769 34.0985M34.727 31V23.9225C34.727 23.9225 34.6056 21 31.9997 21C29.3938 21 29.2725 23.9225 29.2725 23.9225V34.0985M32.0246 28V36.0378C30.5832 36.0378 29.3065 37.0674 29.0456 38.5363C28.7573 40.1768 29.8556 41.7418 31.4961 42.0301C33.1366 42.3184 34.7016 41.2201 34.9899 39.5796C35.0928 38.9756 35.0105 38.3853 34.784 37.8568"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHomeRenovation9.displayName = "Pictogram.HomeRenovation9";
