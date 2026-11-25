import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBeach2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M39 53L30.5 25M26.5 26L50.7995 19.9718C44.4247 11.7765 33.096 8.60939 23.1412 12.9405C15.8256 16.128 10.9734 22.6246 9.57935 29.9198L21.3614 27.0775C20.5003 22.5001 22.5 17 25 15.5M26.8881 11.7275C29.7764 11.73 34.1601 15.3229 35.6213 19.5759M11 43.1186C12.8211 40.2938 15.8289 40.2938 17.65 43.1186C19.2622 45.6271 21.7378 45.6271 23.35 43.1186C25.1711 40.2938 28.1789 40.2938 30 43.1186M36 42.5889C37.8007 40.4704 40.775 40.4704 42.5758 42.5889C44.17 44.4704 46.6179 44.4704 48.2121 42.5889M53 30.9999C53 33.2091 51.2092 35 49 35C46.7908 35 45 33.2091 45 30.9999C45 28.7908 46.7908 27 49 27"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBeach2.displayName = "Pictogram.Beach2";
