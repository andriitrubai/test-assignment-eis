import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBirchTree = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M32 47H26C22.6863 47 20 44.3137 20 41V29C20 27.0895 20.8934 25.3883 22.2849 24.2898C22.7051 23.958 23 23.4745 23 22.9391V17C23 13.6863 25.6863 11 29 11H35C38.3137 11 41 13.6863 41 17V22.9391C41 23.4745 41.2949 23.958 41.7151 24.2898C43.1066 25.3883 44 27.0895 44 29V41C44 44.3137 41.3137 47 38 47H36.5M37 62C51.1028 59.5464 62 46.8029 62 32C62 15.43 48.57 2 32 2C15.43 2 2 15.43 2 32C2 48.57 15.43 62 32 62M32 17V53M32 29L35 26M32 39L27 34"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBirchTree.displayName = "Pictogram.BirchTree";
