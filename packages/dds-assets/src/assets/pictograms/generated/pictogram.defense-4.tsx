import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramDefense4 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M46.5152 18.6181C46.9499 24.6331 47.6146 29.9066 46.4129 33.5373C43.1976 43.1895 32.0497 49 32.0497 49C32.0497 49 20.8953 43.1895 17.6865 33.5373C16.4783 29.913 17.1431 24.6331 17.5842 18.6181L32.0561 15L42.3603 17.5761M17.5778 23.6179L32.0433 20L42.7438 22.6719M37.2018 34.9967C36.1614 36.7896 34.2246 38 32 38C28.6826 38 26 35.3108 26 32C26 28.6892 28.6892 26 32 26C35.3108 26 38 28.6892 38 32C38 32 31.7322 32 29.8674 32"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramDefense4.displayName = "Pictogram.Defense4";
