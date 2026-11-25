import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramChat2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0967 62 46.8004 62 32C62 15.4333 48.5666 2 32 2C15.4333 2 2 15.4333 2 32C2 48.5667 15.4333 62 32 62M39.7573 29.0602L33.9579 34.3578L28.7041 29.5993L24.1103 34.6838M15 45.3571L17.0055 41.0742C17.1739 40.7144 17.1531 40.2965 16.9672 39.9454C15.7113 37.5742 15 34.8702 15 32C15 22.6112 22.6112 15 32 15C41.3888 15 49 22.6112 49 32C49 41.3888 41.3888 49 32 49C28.9036 49 26.0005 48.1721 23.5 46.7257C22.5189 46.1582 21.5998 45.4954 20.7552 44.75"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramChat2.displayName = "Pictogram.Chat2";
