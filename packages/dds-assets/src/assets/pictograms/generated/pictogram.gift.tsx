import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramGift = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M33.0001 21L32.0001 25L17 25C15.8954 25 15 25.8954 15 27V29C15 30.1046 15.8954 31 17 31H47C48.1046 31 49 30.1046 49 29V27C49 25.8954 48.1046 25 47 25H37M32.0001 35V49H21C19.8954 49 19 48.1046 19 47V35M45 31V47C45 48.1046 44.1046 49 43 49H37M33 20.9588C33.2737 19.3247 34.8203 18.2219 36.4544 18.4956C38.0885 18.7693 39.1913 20.3159 38.9176 21.95M27.1213 21.364C25.9497 20.1924 25.9497 18.2929 27.1213 17.1213C28.2929 15.9497 30.1924 15.9497 31.364 17.1213"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramGift.displayName = "Pictogram.Gift";
