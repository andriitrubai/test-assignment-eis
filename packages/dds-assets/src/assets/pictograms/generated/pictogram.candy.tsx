import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCandy = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M25.8987 41.8385L23.3422 47.1172C22.5373 48.7742 20.5371 49.4725 18.8801 48.6618C17.2231 47.857 16.5307 45.8567 17.3355 44.1997L28.8991 20.3625C31.1893 15.64 36.8941 13.6635 41.6166 15.9537C46.339 18.2439 48.3156 23.9487 46.0254 28.6712C45.2206 30.3282 43.2203 31.0207 41.5633 30.2158C39.9063 29.411 39.2139 27.4107 40.0188 25.7537C40.6993 24.3453 40.1134 22.6408 38.705 21.9603C37.2965 21.2797 35.5922 21.8657 34.9116 23.2742L28.0706 37.3823M24.0228 45.7029L22.8688 39.5838M28.053 37.4593L26.8575 31.1213M32.3432 28.5648L30.9821 21.7474M38.0837 21.3745L38.6104 17.7291M40.4625 25.4283L43.3623 23.5877"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCandy.displayName = "Pictogram.Candy";
