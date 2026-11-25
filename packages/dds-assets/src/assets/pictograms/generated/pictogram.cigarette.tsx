import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCigarette = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M40.4347 31.199L24.3999 46.3826L19.8516 42.0823L39.6778 23.3085L44.2261 27.6088L53.0009 19.3003L48.4596 15L42.7129 20.435M21.0562 49.5546L16.5078 45.2478M15.0114 37.5827C14.9167 36.1412 15.4107 34.6659 16.5138 33.5696C18.0974 31.986 19.1193 30.0438 19.5727 28M13.5 42C10.1667 38.8225 10.1667 33.6775 13.5 30.5C16.8333 27.3226 16.8333 22.1775 13.5 19M37.1703 61.5466C51.2736 59.0968 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4334 2 2 15.4333 2 32C2 48.5666 15.4334 61.9999 32 61.9999"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCigarette.displayName = "Pictogram.Cigarette";
