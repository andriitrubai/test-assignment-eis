import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramChat3 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M52 46L50.3484 42.4728C50.2097 42.1766 50.2269 41.8324 50.38 41.5433C51.4142 39.5905 52 37.3637 52 35C52 27.268 45.732 21 38 21C30.268 21 24 27.268 24 35C24 42.732 30.268 49 38 49C40.55 49 42.9408 48.3182 45 47.127C45.808 46.6597 46.5649 46.1138 47.2604 45.5M11 28.8571L12.1164 26.4728C12.2552 26.1766 12.2371 25.8328 12.0884 25.5414C11.3925 24.1787 11 22.6352 11 21C11 15.4772 15.4772 11 21 11C25.8379 11 29.8734 14.4355 30.8 19M21 31C19.1786 31 17.4709 30.513 16 29.6622C15.6527 29.4612 15.3185 29.24 14.9992 29.0001"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramChat3.displayName = "Pictogram.Chat3";
