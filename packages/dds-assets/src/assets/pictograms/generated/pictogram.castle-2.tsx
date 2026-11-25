import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramCastle2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M30 21V22.6008M15 53H21M21 53V31C17.1871 30.0655 14.999 30.0513 11 31V46.4612M21 53H49M21 48.9132V39L31 35V45H43M15 35V37M15 41V43M25 41V42M27 45V47M31 49V53M43 49V53M43.5 41H41L41 32C41 32 41.0001 30 43 30C45 30 45 32 45 32M51.5 41H49L49 32C49 32 49.0001 30 51 30C53 30 53 32 53 32M25 30.8423V17H35V41M31 17V11H37V13H35M35 25H53"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramCastle2.displayName = "Pictogram.Castle2";
