import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramAstronaut = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M44 51C44 49.6119 43.0965 49 41.9426 49H22.0574C20.9035 49 20 49.6119 20 51M25 53H39M40.8033 43.9909C45.7105 41.1555 49 36.0335 49 30.1707C49 21.2439 41.3875 14 32.0045 14C22.6215 14 15 21.2439 15 30.1799C15 36.0427 18.2895 41.1646 23.2057 44M38.2814 24.4043C36.3697 24.6064 34.2676 24.723 32.0579 24.723C28.6731 24.723 25.5366 24.4587 22.9379 24C21.1172 25.8503 20 28.2527 20 30.8882C20 34.7055 22.3255 37.4189 25.7931 39.2614C25.7931 39.2614 28.2841 40 31.9917 40C35.6993 40 38.2152 39.2614 38.2152 39.2614C41.6828 37.4111 44 34.7055 44 30.8882C44 28.2604 42.8993 25.8581 41.0786 24.0155M26 28C24.7345 29.4497 24 31.1684 24 33M16 51V48.2786C16 45.9648 18 44 18 44M48 51V48.2786C48 45.9648 47 44 47 44"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramAstronaut.displayName = "Pictogram.Astronaut";
