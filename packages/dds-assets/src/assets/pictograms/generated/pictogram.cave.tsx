import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCave = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M26 26.1097L30.2922 27.0878L40.2793 25L43 31M41.0944 35.2451L46.7423 33L48.1352 42.661L49 49H37V43.3729C37 40.7676 35.0469 38.6562 32.7809 38.6562C30.515 38.6562 28.6211 40.7676 28.6211 44.0315V49H15L17.6633 37.7748L23.4466 33.7458L29.289 33M35 21L31 19H25L19.4343 25.0772L17 33"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCave.displayName = "Pictogram.Cave";
