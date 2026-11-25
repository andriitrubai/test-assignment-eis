import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramLindenTree = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M36.2285 45.2559C37.3223 44.169 38 42.6638 38 41C41.3137 41 44 38.3137 44 35V33.5C44 32.0805 43.5056 30.7774 42.6816 29.75C43.5056 28.7226 44 27.4195 44 26V24.5C44 21.1863 41.3137 18.5 38 18.5V17C38 13.6863 35.3137 11 32 11C28.6863 11 26 13.6863 26 17V18.5C22.6863 18.5 20 21.1863 20 24.5V26C20 27.4192 20.4936 28.7227 21.3174 29.75C20.4936 30.7773 20 32.0808 20 33.5V35C20 38.2102 22.5211 40.8316 25.6914 40.9922L26 41L26.0078 41.3086C26.1684 44.4789 28.7898 47 32 47M37 62C51.1028 59.5464 62 46.8029 62 32C62 15.43 48.57 2 32 2C15.43 2 2 15.43 2 32C2 48.57 15.43 62 32 62M32 17V53M32 29L29 26M32 35L37 30"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramLindenTree.displayName = "Pictogram.LindenTree";
