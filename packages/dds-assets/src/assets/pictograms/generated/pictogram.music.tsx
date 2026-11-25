import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMusic = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M20 40C17.2368 40 15 41.7705 15 44C15 46.2295 17.2368 48 20 48C22.7632 48 25 46.2295 25 44V19.1332L46 15V39.8668M46 40C46 42.2295 43.7632 44 41 44C38.2368 44 36 42.2295 36 40C36 37.7705 38.2368 36 41 36M46 20L34 22M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMusic.displayName = "Pictogram.Music";
