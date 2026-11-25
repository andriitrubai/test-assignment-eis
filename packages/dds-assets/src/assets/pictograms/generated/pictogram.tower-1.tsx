import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramTower1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.2002 61.5466C53.5146 58.6772 64.4156 43.1189 61.5398 26.8027C58.664 10.4864 43.1142 -0.415876 26.7998 2.46027C10.4854 5.32966 -0.415602 20.888 2.46022 37.2042C4.98418 51.5511 17.4551 62.0135 32.0237 62M15 49V15H21.9342V20.8605H28V15H36V20.8605H42.072V15H49V49M36 39.0001V33.2623C36 30.9059 34.271 29.0001 32.1332 29.0001C29.9955 29.0001 28 30.9059 28 33.2623V39H32"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramTower1.displayName = "Pictogram.Tower1";
