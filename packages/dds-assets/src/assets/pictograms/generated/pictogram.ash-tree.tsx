import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramAshTree = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M32 47C27.0294 47 23 42.9706 23 38C23 37.5208 22.7606 37.0716 22.3787 36.7821C20.9338 35.6868 20 33.953 20 32V25.25C20 23.0488 21.186 21.1256 22.9532 20.0816C22.982 20.0645 23 20.0335 23 20C23 15.0294 27.0294 11 32 11C36.9706 11 41 15.0294 41 20C41 20.0335 41.0172 20.0645 41.0461 20.0816C42.8136 21.1255 44 23.0486 44 25.25V32C44 33.9532 43.0658 35.6869 41.6206 36.7822C41.2387 37.0716 41 37.5208 41 38C41 41.4783 39.0268 44.4958 36.1387 45.994M37 62C51.1028 59.5464 62 46.8029 62 32C62 15.43 48.57 2 32 2C15.43 2 2 15.43 2 32C2 48.57 15.43 62 32 62M32 17V53M32 29L29 26M32 35L37 30"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramAshTree.displayName = "Pictogram.AshTree";
