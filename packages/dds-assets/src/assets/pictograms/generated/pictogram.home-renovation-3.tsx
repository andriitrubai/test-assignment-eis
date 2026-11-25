import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHomeRenovation3 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M52.9997 25L31.9997 15L10.9997 25M15 49H49L48.9992 27M15 27V45M43 20.2383V15H47V18M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M35.4727 31.377C35.4727 31.377 36.7499 30.3889 37.8184 29.5445C39.4212 28.2779 39.3961 25.6369 37.7266 24.4871C37.7015 24.4692 37.6765 24.4512 37.6431 24.4332C35.9735 23.3283 33.7948 24.4512 33.4108 26.5083L32 34L37.0624 38.8534C38.4589 40.1896 38.2764 42.6723 36.6418 43.6378C36.618 43.6551 36.5863 43.6637 36.5625 43.681C34.8883 44.6206 32.8649 43.3792 32.6507 41.3361C32.5078 39.9741 32.3571 38.362 32.3571 38.362M27.9702 31.5059C27.9702 31.5059 26.47 30.8198 25.2052 30.2585C23.3037 29.412 21.0969 30.7396 21.001 32.8603C21.001 32.8959 21.001 32.9316 21.001 32.9583C20.9486 35.0433 23.0333 36.5046 24.9697 35.8364L32 33.4127"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHomeRenovation3.displayName = "Pictogram.HomeRenovation3";
