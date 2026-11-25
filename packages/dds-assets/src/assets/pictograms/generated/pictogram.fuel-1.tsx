import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramFuel1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M39 35C40.6567 35 42 36.3433 42 38C42 39.6567 43.1194 41 44.5 41C45.8806 41 47 39.6567 47 38V29M47 53H17V15H39V47M35 29H21V19H35V25M43 23L45.5 25.5M49.0453 27.0247C49.0738 27.3535 49.0008 27.6769 48.8357 27.9542C48.6706 28.2314 48.4207 28.4499 48.1178 28.5821C47.8149 28.7143 47.4725 28.7541 47.1341 28.6966C46.7957 28.639 46.4764 28.4867 46.2167 28.2589C45.9571 28.0311 45.7687 27.7381 45.6755 27.4169C45.5822 27.0957 45.5884 26.7609 45.693 26.4548C45.7977 26.1488 45.9963 25.8852 46.2635 25.6976C46.5308 25.5099 46.8547 25.4067 47.1943 25.4008"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramFuel1.displayName = "Pictogram.Fuel1";
