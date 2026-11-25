import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHuman2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M24.1608 26.784C23.2742 22.3581 26.1436 18.0472 30.5695 17.1607C34.9954 16.2742 39.3062 19.1435 40.1928 23.5694C41.0793 27.9953 38.2099 32.3061 33.784 33.1927C31.1109 33.7273 28.4784 32.8949 26.6173 31.176M32 53H45V41.2682C45 41.2682 40.0998 37 31.9937 37C23.8876 37 19 41.2682 19 41.2682V53"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHuman2.displayName = "Pictogram.Human2";
