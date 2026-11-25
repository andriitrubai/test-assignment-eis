import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramEuro = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M7.17073 32.0001C7.17073 18.2893 18.2896 7.1704 32.0004 7.1704C45.7112 7.1704 56.8301 18.2893 56.8301 32.0001C56.8301 45.7109 45.7112 57 32.0004 57C20.5093 57 10.8454 49.0269 8.00989 38.4291M15 28.1349L30 28M15 36H30M43 26.3333C43 20.0734 38.0758 15 32 15C25.9242 15 21 20.0734 21 26.3333V37.6667C21 43.9266 25.9242 49 32 49C38.0758 49 43 43.9266 43 37.6667M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramEuro.displayName = "Pictogram.Euro";
