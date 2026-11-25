import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSnowWind = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.2382 25.0759L38.2336 24.4123M37.2382 20.0179L44.8151 25.0759M41.03 25.665V27.0666M41.03 18.0001V19.3408M41.2398 22.4013L44.815 20.0179M23.189 45.0759L24.1844 44.4123M23.189 40.0179L30.7659 45.0759M26.9808 45.665V47.0667M26.9808 38.0001V39.3408M27.1905 42.4013L30.7657 40.0179M30.8718 49.0059C34.5901 49.0059 36.9962 46.4825 36.9962 41.7674C36.9962 38.0491 33.9805 35.0335 30.2622 35.0335H15M44.8633 15.0269C49.3817 15.0269 53.0461 18.2988 53.0461 22.8172C53.0461 27.3357 49.3817 31.0001 44.8633 31.0001H10.9902M29.2854 19.0238C31.3459 19.0238 33.0134 20.8077 33.0134 23.012C33.0134 25.2163 31.3459 27.0002 29.2854 27.0002H15"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSnowWind.displayName = "Pictogram.SnowWind";
