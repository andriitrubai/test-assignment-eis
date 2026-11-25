import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHuman1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M40.0009 41C44.2925 42.2913 46 44.2747 46 44.2747V53H32M32 53H18V44.2747C18 44.2747 19.7075 42.2913 23.9991 41M32 53L32 46M37.1703 61.5466C51.2736 59.0967 62 46.8003 62 32C62 15.4333 48.5667 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5666 15.4333 62 32 62M41.8523 32.0742C39.883 35.4782 36.2083 37.7656 31.9922 37.7656C25.7053 37.7656 20.6094 32.6697 20.6094 26.3828C20.6094 20.0958 25.7053 15 31.9922 15C38.2791 15 43.375 20.0958 43.375 26.3828C43.375 26.3828 38.2047 28.4536 33.0276 28.4536C27.8573 28.4536 24.636 26.3828 24.636 26.3828M29 22V23.0354M35 22V23.0354M32 42V43.0354"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHuman1.displayName = "Pictogram.Human1";
