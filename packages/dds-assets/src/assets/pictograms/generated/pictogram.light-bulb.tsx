import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramLightBulb = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M42.2158 29.1884C42.2158 23.2968 37.1097 18.5835 31.0871 19.2381C26.4393 19.7618 22.7079 23.5586 22.2497 28.2065C21.9223 31.807 23.4934 35.0801 26.0465 37.1094C26.7666 37.6986 27.2248 38.4842 27.2248 39.4006V43.2629H37.2406V39.4006C37.2406 38.4842 37.6989 37.6986 38.419 37.1094C39.27 36.4548 40.0555 35.6038 40.6447 34.6873M27.1594 48.2383L37.1752 47.1909M29.7124 51.9695L34.6876 51.4458M32.2 9.15723V12.1685M12.3648 20.6133L14.9833 22.1189M12.3648 43.4597L14.9833 42.0195M51.9698 43.5252L49.4167 42.0195M51.9698 20.6133L49.4167 22.1189M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramLightBulb.displayName = "Pictogram.LightBulb";
