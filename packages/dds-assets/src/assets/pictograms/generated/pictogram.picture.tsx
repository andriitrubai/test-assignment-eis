import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramPicture = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4085 2 2 15.4086 2 32C2 48.5914 15.4085 62 32 62M49 49H15V15H49V45M19.0005 45L26.0005 33L30.0005 40L37.0005 29L45.0005 45M25 28C22.7705 28 21 26.2295 21 24C21 21.7705 22.7705 20 25 20C27.2295 20 29 21.7705 29 24"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramPicture.displayName = "Pictogram.Picture";
