import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramDrink = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M26 33V31M38 33V31M32 37V35M32 29V27M26 41V39M38 41V39M32 45V43M19 15L21.3532 49H42.634L45 15H25.24M20 23.5478L20.0978 23.6242C22.5676 25.4586 26.4189 25.4586 28.8887 23.6242L28.9865 23.5478C31.7619 21.4841 36.1268 21.4841 38.9022 23.5478L39 23.6115"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramDrink.displayName = "Pictogram.Drink";
