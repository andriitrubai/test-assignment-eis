import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramThumbsUp = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M39 35H41M40 39H41M15 31H24.5417C24.5417 31 31.5129 26.2117 33.4244 25.1575C36.2297 23.606 37.3004 21.2146 37.734 20.2375C38.327 18.9089 38.8579 18.7803 39.9287 19.2432C41.3269 19.8517 40.9552 21.1889 40.9552 23.2117C40.9552 24.1632 39.9021 25.3546 39.0792 26.2546M34.096 31H47C48.1064 31 49 31.8969 49 33C49 34.1031 48.1031 35 47 35H46C47.1064 35 48 35.8969 48 37C48 38.1031 47.1031 39 46 39C47.1064 39 48 39.8969 48 41C48 42.1031 47.1031 43 46 43H44C45.1064 43 46 43.8969 46 45C46 46.1031 45.1031 47 44 47H31.2302C26.5095 47 25.6748 44.4592 25.6748 44.4592H15"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramThumbsUp.displayName = "Pictogram.ThumbsUp";
