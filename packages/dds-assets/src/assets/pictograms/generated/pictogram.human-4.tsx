import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHuman4 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M35.5 29C31.9106 29 29 26.0894 29 22.5C29 18.9106 31.9106 16 35.5 16C39.0894 16 42 18.9106 42 22.5C42 24.905 40.6927 27.0049 38.75 28.1285M33 22L35 24L38 21M34.354 53C26.2652 53 20.3123 47.5522 20.3123 40V34H15L18.0983 27.8628C19.1566 25.7665 19.5559 23.406 20.1997 21.1477C21.8654 15.3048 27.5713 11 34.354 11C42.4428 11 49 17.1222 49 24.6744V39.3256C49 43.6435 46.8565 47.4939 43.5088 50"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHuman4.displayName = "Pictogram.Human4";
