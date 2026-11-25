import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHeart = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32.0001C62 15.4334 48.5667 2 32 2C15.4333 2 2 15.4334 2 32.0001C2 48.5667 15.4333 61.9999 32 61.9999M35.2738 45.666L46.2006 34.5576C49.9332 30.5434 50 23.5 46.2006 20.0107C41.5 15 35.4286 17.4523 32 22C28.5688 17.4488 23 15.5 17.7994 20.0107C14.0669 24.0249 14.0669 30.5359 17.7994 34.5576L32 49"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHeart.displayName = "Pictogram.Heart";
