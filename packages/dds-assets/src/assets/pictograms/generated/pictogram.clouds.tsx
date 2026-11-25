import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramClouds = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M31 40C29.5 37.5 29.5 32.5 33.6967 30.0004C37.548 27.8772 42.2933 29.0715 44.5628 34.1803C48.2765 31.9245 52.1277 34.0476 52.8842 37.4978C53.5719 40.8816 51.1649 44 46.4884 44C46.4884 44 30.1449 44 26.5 44C24 44 22 42 22 39.5C22 37 24 35 26.5 35M18.7258 37C13.8249 36.278 10.427 31.6833 11.0804 26.7605C11.7992 21.8376 16.3734 18.4244 21.2742 19.0808C26.1751 19.8028 29.573 24.3975 28.9196 29.3203M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramClouds.displayName = "Pictogram.Clouds";
