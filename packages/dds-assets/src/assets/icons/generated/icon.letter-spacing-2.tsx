import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconLetterSpacing2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M2 18H22M5 21L2 18L5 15M19 21L22 18L19 15M7 3H17M12 3V14"
      />
    </Component>
  ),
});

IconLetterSpacing2.displayName = "Icon.LetterSpacing2";
