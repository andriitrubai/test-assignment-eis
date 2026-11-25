import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramBriefcase1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M51 34.0327V46H13V22H51V29.9782L34.0727 33.5749V36.9755H29.8582V33.5749L16.2473 30.6975M38 19V17C38 15.9032 36.9091 15 35.5844 15H28.4156C27.0909 15 26 15.9032 26 17V22M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramBriefcase1.displayName = "Pictogram.Briefcase1";
