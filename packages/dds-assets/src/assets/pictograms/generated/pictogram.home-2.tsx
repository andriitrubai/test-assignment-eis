import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramHome2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M46 50H18V14H46V45.9492M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62M23 19V20M29 19V20M35 19V20M23 24V25M29 24V25M35 24V25M23 29V30M29 29V30M35 29V30M41 19V20M41 24V25M41 29V30M23 35V36M29 35V36M35 35V36M23 40V41M29 40V41M30 50V45H34V47.013M35 40V41M41 35V36M41 40V41"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramHome2.displayName = "Pictogram.Home2";
