import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramPaperclip = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M40 25.3333V45.8287C40 50.3832 36.3934 54 32 54C27.541 54 24 50.3162 24 45.8287V14.081C24 12.4065 25.377 11 27.0164 11H33.0492C34.6885 11 36.0656 12.4065 36.0656 14.081V40.6713C36.0656 42.9486 34.2951 44.757 32.0656 44.757C29.8361 44.757 28.0656 42.9486 28.0656 40.6713V25.3333M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4086 2 2 15.4086 2 32C2 48.5914 15.4086 62 32 62"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramPaperclip.displayName = "Pictogram.Paperclip";
