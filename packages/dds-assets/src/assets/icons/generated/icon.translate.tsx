import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconTranslate = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3 5H17M10 5V3M13 21L17 11L21 21M15 18H17M4 18C7 17 13 10 13 5M6 9C6 9 8 13 11 15"
      />
    </Component>
  ),
});

IconTranslate.displayName = "Icon.Translate";
