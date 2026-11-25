import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const PictogramTrash = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M37.1467 61.5937C51.2325 59.1558 62 46.8307 62 32C62 15.4086 48.5914 2 32 2C15.4085 2 2 15.4086 2 32C2 48.5914 15.4085 62 32 62M43 22V47L40.1946 48.9684H23.6032C22.7906 48.1558 21.8126 47.6817 21 46.8691V22M28 48V22M36 48V22M45 18H36V15H28V18H19"
        vectorEffect="non-scaling-stroke"
      />
    </Component>
  ),
});

PictogramTrash.displayName = "Pictogram.Trash";
