import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramSettings1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4085 2 2 15.4086 2 32C2 48.5914 15.4085 62 32 62M15 19V25M19 22H49M29 28.9526V35.1152M33 32H49M15 32H25M49 45V39M45 42H15"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramSettings1.displayName = "Pictogram.Settings1";
