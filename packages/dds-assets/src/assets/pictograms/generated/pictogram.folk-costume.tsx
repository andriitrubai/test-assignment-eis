import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramFolkCostume = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M28 15.0001C28 12.7909 29.7908 11 32 11C34.2092 11 36 12.7909 36 15.0001C36 17.2092 34.2092 19 32 19M35 23.0297V31M35 31H29V23L19 31M35 31C42.6054 32.1698 47 40.7682 47 50M28.9149 31C21.3652 32.1923 17 40.9558 17 50.3649C17 50.3649 20.8812 53 32 53C36.1223 53 38.841 51.9556 41 51.5C40.981 42.655 38.4716 38.0052 36 35M23 52C23.019 43.155 25.5284 38.0052 28 35M29 52.5C29 42 30 39.5 32 36C34 38.5 35 44 35 47M45 31L35 23"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramFolkCostume.displayName = "Pictogram.FolkCostume";
