import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconCodeSnippet1 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M16 18L22 12L16 6M8 6L2 12L8 18"
      />
    </Component>
  ),
});

IconCodeSnippet1.displayName = "Icon.CodeSnippet1";
