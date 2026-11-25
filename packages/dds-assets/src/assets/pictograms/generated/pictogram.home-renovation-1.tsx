import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHomeRenovation1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M52.9997 25L31.9997 15L27 17.5L26 23H32.5L25 35.5L25.5 28H20L21 20L10.9997 25M49 49L48.9992 41.5M15 27V49H35M48.9992 27V32M43 20.2383V15H47V18M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M41.9995 53.0001L38.3989 43.0943L35.9624 43.9318C35.9624 43.9318 35.327 41.8617 33.8154 42.3817C32.3037 42.9016 33.074 44.9331 33.074 44.9331L31.8031 45.376L29.1842 37.8757L30.4551 37.4328C30.4551 37.4328 30.9462 39.705 32.5156 39.1659C34.0849 38.6267 33.2088 36.4796 33.2088 36.4796L35.7795 35.5842C44.907 32.3973 50.1254 34.3518 51.5696 38.4919C51.5696 38.4919 48.479 36.9225 45.8313 37.8468C43.9249 38.5978 41.6719 39.3199 42.4903 41.6884L46.4997 53.0002"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHomeRenovation1.displayName = "Pictogram.HomeRenovation1";
