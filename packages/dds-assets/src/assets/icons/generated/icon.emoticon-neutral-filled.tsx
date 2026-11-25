import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconEmoticonNeutralFilled = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path
        strokeLinecap="round"
        strokeWidth="2"
        d="M8 16H16M8 10V8M16 10V8"
        style={{ stroke: "var(--icon-contrast, white)" }}
      />
    </Component>
  ),
});

IconEmoticonNeutralFilled.displayName = "Icon.EmoticonNeutralFilled";
