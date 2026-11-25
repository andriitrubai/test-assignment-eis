import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBurokratt = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M31.996 35.4387C37.3605 35.4387 52 33.1543 52 25.2133C52 18.4326 41.3462 15 31.996 15C23.1847 15 11.7412 20.0643 12.0045 28.6459C12.2927 37.989 24.0746 42.2314 31.996 42.2314C39.4035 42.2314 52 39.4031 52 32.0423C52 25.4067 40.8699 21.8532 31.996 21.8532C23.5983 21.8532 12.0045 26.2044 12.0045 35.4387C12.0045 44.6729 24.6637 49 31.996 49M29 28V29M35 28V29"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBurokratt.displayName = "Pictogram.Burokratt";
