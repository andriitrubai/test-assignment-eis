import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramShip1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.17 61.55C51.27 59.1 62 46.81 62 32C62 15.43 48.57 2 32 2C15.43 2 2 15.43 2 32C2 48.57 15.43 62 32 62M53 47C49.5 47 49.5 44 46 44C42.5 44 42.5 47 39 47C35.5 47 35.5093 44 32.0093 44C28.5093 44 28.5093 47 25.0093 47C21.5093 47 21.5093 44 18 44C14.4907 44 14.5 47 11 47M46 50C42.5 50 42.5 53 39 53C35.5 53 35.5093 50 32.0093 50C28.5093 50 28.5093 53 25.0093 53C21.5093 53 21.5093 50 18 50M44.9305 41.0901L48 30L32 25L16 30L18.02 41.0901M32 25V41M18 25L20 20H37M46 29L44.0002 20H41.0002L41 15H23V20M31.9922 11H30V15M34.9922 15V11"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramShip1.displayName = "Pictogram.Ship1";
