import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconEmoticonGoodFilled = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path
        strokeLinecap="round"
        strokeWidth="2"
        d="M7.28467 15C7.97106 16.942 9.82313 18.3333 12.0002 18.3333C14.1772 18.3333 16.0293 16.942 16.7156 15M8 10V8M16 10V8"
        style={{ stroke: "var(--icon-contrast, white)" }}
      />
    </Component>
  ),
});

IconEmoticonGoodFilled.displayName = "Icon.EmoticonGoodFilled";
