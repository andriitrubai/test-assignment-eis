import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSkateboard = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M50.4385 32.0694C51.5241 31.7814 52.643 32.4162 52.9294 33.483C53.2224 34.5497 52.5765 35.6492 51.4909 35.9306C50.4053 36.2186 49.2864 35.5838 49 34.517M26.4385 39.0694C27.5241 38.7814 28.643 39.4162 28.9294 40.483C29.2224 41.5497 28.5765 42.6492 27.4909 42.9306C26.4053 43.2186 25.2864 42.5838 25 41.517M47 31.9532C45.6925 32.1474 44.3449 31.7193 44 31M23 38.9064C21.6925 39.2948 20.3449 38.4387 20 37M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M46.6454 29.8594C52.4392 28.277 54.6327 24.5669 51.71 22.5624C49.172 20.8217 45.8645 23.5822 42.046 24.6255L20.0021 30.6565C16.1894 31.6998 10.7344 31.3364 11.01 33.6984C11.3259 36.418 17.1081 37.9419 22.9019 36.3594L46.6454 29.8594Z"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSkateboard.displayName = "Pictogram.Skateboard";
