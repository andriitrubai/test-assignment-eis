import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMicrophone = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1704 61.5466C51.2737 59.0968 62 46.8004 62 32C62 15.4333 48.5667 2 32 2C15.4334 2 2 15.4333 2 32C2 48.5667 15.4334 62 32 62M38 29V21.25C38 17.7945 35.3108 15 32 15C28.6827 15 26 17.8013 26 21.25V33.75C26 37.2055 28.6892 40 32 40C35.3173 40 38 37.1987 38 33.75V33H30M42 33V34.0006C42 39.5202 37.5265 44 32 44M32 44C26.48 44 22 39.5267 22 34.0006V33M32 44L32.0006 53.2766M38.2057 53.2766L32.0006 53.2766H25.7949M30 29.1015V29M34 29.1015V29M30 23.1015V23M34 23.1015V23M32 20.1015V20M32 26.1015V26"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMicrophone.displayName = "Pictogram.Microphone";
