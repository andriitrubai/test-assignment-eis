import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramTShirt = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.197 61.5518C53.5117 58.6831 64.4155 43.1297 61.54 26.8081C58.6645 10.4865 43.1178 -0.410405 26.803 2.45828C10.4883 5.32696 -0.415444 20.8804 2.46004 37.202C4.98203 51.5522 17.4561 62.014 32.0238 62.0004M35 28L32 25L29 28M32 30V39M20 49H44L43.9424 25L47 28L52 23L44 15H37C37 18 35 20 32 20C29 20 26 18 26 15H20L12 23L17 28L20 25V45"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramTShirt.displayName = "Pictogram.TShirt";
