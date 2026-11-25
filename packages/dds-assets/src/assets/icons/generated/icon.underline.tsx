import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconUnderline = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M18 3.5V10.5C18 13.8137 15.3137 16.5 12 16.5C8.68629 16.5 6 13.8137 6 10.5V3.5M4 20.5H20"
      />
    </Component>
  ),
});

IconUnderline.displayName = "Icon.Underline";
