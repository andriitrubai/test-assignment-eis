import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSpray = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M32.0204 62C17.4534 62.0136 4.98012 51.5521 2.45826 37.2023C-0.410265 20.8881 10.4861 5.33519 26.7999 2.4598C43.1138 -0.415585 58.6732 10.4946 61.5417 26.8088C64.4103 43.1231 53.5139 58.676 37.2001 61.5513M41 24V53H24V20H41M35 16V11H29V16M45 17L47.069 18.0345M43.9999 11L38.2069 13.3793L41.9999 15"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSpray.displayName = "Pictogram.Spray";
