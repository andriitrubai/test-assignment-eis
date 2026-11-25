import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramMicrobiology = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1722 61.5446C51.275 59.0911 62 46.8029 62 32C62 15.43 48.57 2 32 2C15.43 2 2 15.43 2 32C2 48.57 15.43 62 32 62M40.3618 14.0743C49.1587 19.8012 51.6439 31.5705 45.9239 40.3613C40.1974 49.1587 28.4287 51.6441 19.6383 45.9238C10.8414 40.1969 8.35607 28.4276 14.0761 19.6368C18.6126 12.6673 27.1532 9.45865 35.1546 11.7139M39 51L41 55M20 28C21.0988 28 22 28.9481 22 30.1039V33.8961C22 35.0519 21.0988 36 20 36C18.9012 36 18 35.0519 18 33.8961V32.039M32 38C32 35.7939 33.794 34 36 34C38.2061 34 40 35.7939 40 38C40 40.2061 38.2061 42 36 42M41 22.5C41 23.8743 39.9865 25 38.7492 25H31.2508C30.0135 25 29 23.8743 29 22.5C29 21.1257 30.0135 20 31.2508 20H37"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramMicrobiology.displayName = "Pictogram.Microbiology";
