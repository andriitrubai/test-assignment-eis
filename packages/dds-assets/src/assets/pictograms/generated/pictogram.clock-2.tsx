import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramClock2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M39.2913 47.3881C37.0883 48.4343 34.6202 49.0163 32.012 49.0163M42.754 45.2074C46.5779 42.0909 49.0239 37.3388 49.0239 32.012C49.0239 22.6183 41.4058 15.0001 32.012 15.0001C22.6183 15.0001 15.0001 22.6182 15.0001 32.0119C15.0001 37.3387 17.4461 42.0908 21.2699 45.2073M24.8068 47.425C26.995 48.4491 29.441 49.0238 32.0197 49.0238M21.6089 13C19.0891 14.2746 16.8494 16.0207 15.0001 18.1205M49.0001 18C47.0294 15.9277 44.6555 14.2242 42.0001 13M19.0001 51L21.0814 49M45.0001 51L42.9186 49M32 21.1182V33.6505L37.0321 38.6825"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramClock2.displayName = "Pictogram.Clock2";
