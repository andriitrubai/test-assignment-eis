import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHealthTech = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37 19V15H27V27H15V37H27V49H37M37 40V37H49V27H37L33.5 30M37.3929 44.9604C36.3109 45.1784 35.2577 44.4749 35.0396 43.3929C34.8216 42.3109 35.5251 41.2577 36.6071 41.0396C37.6891 40.8216 38.7423 41.5251 38.9604 42.6071M37.3929 22.9604C36.3109 23.1784 35.2577 22.4749 35.0396 21.3929C34.8216 20.3109 35.5251 19.2577 36.6071 19.0396C37.6891 18.8216 38.7423 19.5251 38.9604 20.6071M32.3929 33.9604C31.3109 34.1784 30.2577 33.4749 30.0396 32.3929C29.8216 31.3109 30.5251 30.2577 31.6071 30.0396C32.6891 29.8216 33.7423 30.5251 33.9604 31.6071M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHealthTech.displayName = "Pictogram.HealthTech";
