import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBird = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M21 29C23.9152 35.7061 28.7451 42.6022 41.3 41.4371M27.9556 43.0792C16.9359 40.7092 14.1696 32.9677 16.5974 21.3262L12.666 19.3144L17.2028 17.1983C22.3579 10.5312 28.8343 12.6602 31.7113 17.6476L50 49M22 18V19M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBird.displayName = "Pictogram.Bird";
