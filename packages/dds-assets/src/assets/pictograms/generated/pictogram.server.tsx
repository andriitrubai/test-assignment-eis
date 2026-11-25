import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramServer = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M49 48H15V40M15 40H49V44M15 40V32H49V36.0325M15 33V24M15 24H49V28.5M15 24V16H49V20M23 20H19M23 28H19M23 36H19M23 44H19M33 45V43M37 45V43M41 45V43M45 45V43M33 37V35M37 37V35M41 37V35M45 37V35M33 29V27M37 29V27M41 29V27M45 29V27M33 21V19M37 21V19M41 21V19M45 21V19M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramServer.displayName = "Pictogram.Server";
