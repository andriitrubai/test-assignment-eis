import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBook1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M49 49H15M32 19V41M32 18.5919V18.3039M32 18.3039C32 16.1944 30.0233 14.6249 27.9448 15.0785L11 19V45L28 43C29.2092 42.9583 30 43.8265 30 45M32 18.3039C32 16.1944 33.9768 14.6249 36.0553 15.0785L53 19V45L36 44M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBook1.displayName = "Pictogram.Book1";
