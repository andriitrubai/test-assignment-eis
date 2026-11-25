import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramWorld2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M40.8247 57.9432C45.6567 52.6646 48.878 43.1834 48.878 32.3623C48.878 21.5411 45.6567 12.0601 40.8247 6.78152M23.1753 57.9432C18.3433 52.6646 15.122 43.1834 15.122 32.3623C15.122 21.5411 18.3433 12.0601 23.1753 6.78152M32 5.46174V62.369C15.4334 62.369 2 48.9358 2 32.3691C2 15.8025 15.4333 2.36914 32 2.36914C48.5667 2.36914 62 15.8025 62 32.3691C62 47.1695 51.2736 59.4659 37.1703 61.9157M5.09949 32.3623H58.8938M11.3052 48.9087H52.688M11.3052 15.8025H52.688"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramWorld2.displayName = "Pictogram.World2";
