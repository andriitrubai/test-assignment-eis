import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramStroller = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M32 15H36.9381C43.6005 15 49 20.4168 49 27.1004V28.1968C49 33.0369 45.0495 37 40.2248 37H27.6124C22.7876 37 18.8371 33.8402 18.8371 29V27.9037C18.8371 26.385 17.6067 25.1506 16.0929 25.1506H15M35 19L37.752 27H46M42 20L38 27M19 27H31M26.9205 48.1014C24.6513 49.4115 21.7984 48.729 20.5571 46.5791C19.3159 44.4292 20.1513 41.6173 22.4205 40.3071C23.65 39.5973 25.0452 39.4725 26.2732 39.8468M40.4452 40.3064C42.9761 39.6283 45.5553 41.0259 46.1978 43.4238C46.8403 45.8217 45.3055 48.3216 42.7745 48.9998C41.4032 49.3672 40.0233 49.1267 38.934 48.4473M38 37C35.4779 41.7679 30.5958 45 25 45M31 40C30.2333 39.0885 29.5583 38.0796 29 37M42 45C39.0394 45 36.2913 43.8993 34 42"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramStroller.displayName = "Pictogram.Stroller";
