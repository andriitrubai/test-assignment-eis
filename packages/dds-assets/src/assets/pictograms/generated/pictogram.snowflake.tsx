import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSnowflake = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M48 22L36.2051 30.0131C35.8315 29.3829 35.2854 28.8358 34.5884 28.448C32.4903 27.2778 29.8031 27.9772 28.5888 29.9992C27.3745 32.0213 28.1002 34.6111 30.1983 35.7814C32.2964 36.9517 34.9836 36.2523 36.1979 34.2303L49 42M32 11V27.5531M37.1766 13.4512L32.0063 18.6215L26.8359 13.4512M15 22L28.4174 29.923M18.5258 18.2422L20.4207 25.3074L13.3555 27.1955M15 41.9999L28.4135 34.0645M15 37L20 39L19 44M31.9999 53L32.0059 37M26.8223 50.5501L31.9926 45.373L37.1629 50.5501M45.473 45.7589L43.5781 38.6937L50.6433 36.7988M49.5871 25.8089L42.8619 25.4998L43.9992 18.9999M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSnowflake.displayName = "Pictogram.Snowflake";
