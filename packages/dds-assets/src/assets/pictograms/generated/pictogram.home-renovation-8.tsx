import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHomeRenovation8 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M16.6195 32.429C18.4688 33.211 20.6775 33.0419 22.4317 31.7738C25.0947 29.8505 25.6971 26.1307 23.7738 23.4677C21.8505 20.8046 18.1307 20.2023 15.4677 22.1256C12.8046 24.0489 12.2023 27.7687 14.1256 30.4317M19.0605 27.3672V29.9562M19.0605 21.6396V23.806M16.2178 26.9443H24.4499M15 49H36V45M41.6176 33.913C39.092 31.1655 35.5201 31.567 33.396 33.913C31.5897 35.9081 28.3467 36.3747 26 34.8514M49.9975 38.3302C47.4718 41.0778 43.9 40.6762 41.7759 38.3302C39.6518 35.9842 35.541 35.7517 33.2373 38.383M41.0893 42.8955C38.5636 40.1479 34.9918 40.5495 32.8677 42.8955C30.7436 45.2415 26.6328 45.474 24.3291 42.8426M36 23V29M43.5 25L22.5 15L14 19M33.5 20V15H37.5003V18"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHomeRenovation8.displayName = "Pictogram.HomeRenovation8";
