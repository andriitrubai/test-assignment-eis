import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramFuel2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.2642 61.5376C53.5699 58.6281 64.4381 43.0474 61.529 26.7394C58.6199 10.4314 43.0415 -0.43841 26.7358 2.47107C10.4301 5.38055 -0.438059 20.9612 2.471 37.2693C5.02662 51.6127 17.5193 62.0474 32.0918 61.9998M33 12C44.0723 12 45 22 45 22V52.9992H20V22C20 22 19.9695 18 24 18M27 52.5116V22M29 14H22M28 11H23M31 23L41 49M34 41L31 49M41 23L38 31M39 18C39 19.1046 37.6569 20 36 20C34.3431 20 33 19.1046 33 18C33 16.8954 34.3431 16 36 16C37.6569 16 39 16.8954 39 18Z"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramFuel2.displayName = "Pictogram.Fuel2";
