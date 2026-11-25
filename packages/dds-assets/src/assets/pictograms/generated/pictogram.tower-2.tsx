import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramTower2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M49 53H39V23H49V46.3333M42 27V29M46 27V29M44 33V35M53 43V45M19 53H28.8786L29 23H17L23.8599 11L29 19M19 53V49M19 53H15C15 53 15 49.4394 15 48.4999C15 46.2623 12 44.9999 11 44.9999M19 43V24M41.08 23H37L44.2025 11L49 18.6364M22 31V33M15.6145 42.3692V44.614M26 27V29M53 39H49V35H53M11 35H19V39H15"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramTower2.displayName = "Pictogram.Tower2";
