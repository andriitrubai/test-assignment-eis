import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramChurch2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1703 61.5466C51.2736 59.0968 62 46.8004 62 32C62 15.4334 48.5667 2 32 2C15.4333 2 2 15.4334 2 32C2 48.5667 15.4333 62 32 62M49.0006 36.9998V48.9998H15.0006V32.9998L31.9997 21.6997L49.0006 32.9998M50.0009 30L32.0009 18M32.0009 18L14.0009 30M32.0009 18L32.0007 9M29.4148 12H34.5851M36.0002 45V39L32.0002 35L28.0002 39V49M24.0009 41V39L21.9974 37L20.0009 39V43M44.0009 41V39L41.9974 37L40.0009 39V43"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramChurch2.displayName = "Pictogram.Church2";
