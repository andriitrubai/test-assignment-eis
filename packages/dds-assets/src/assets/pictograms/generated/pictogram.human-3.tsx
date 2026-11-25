import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHuman3 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1701 61.5918C51.2517 59.1429 62 46.8299 62 32C62 15.4014 48.5306 2 32 2C15.4694 2 2 15.4694 2 32C2 48.5986 15.4694 62 32 62M38.6141 25.4635L40.0259 24.049C41.3247 22.6933 41.3247 20.4535 40.0259 19.039C38.7271 17.6244 36.5812 17.6833 35.2259 19.039C35.1694 19.1568 35.0565 19.2158 35 19.3337C34.9435 19.2158 34.8306 19.1568 34.7741 19.039C33.4753 17.6833 31.3294 17.6833 29.9741 19.039C28.6753 20.3946 28.6753 22.6344 29.9741 24.049L35 29M34.354 53C26.2652 53 20.3123 47.5522 20.3123 40V34H15L18.0983 27.8628C19.1566 25.7665 19.5559 23.406 20.1997 21.1477C21.8654 15.3048 27.5713 11 34.354 11C42.4428 11 49 17.1222 49 24.6744V39.3256C49 43.6435 46.8565 47.4939 43.5088 50"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHuman3.displayName = "Pictogram.Human3";
