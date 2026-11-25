import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconEmoticonExcellentFilled = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path
        strokeLinecap="round"
        strokeWidth="2"
        d="M17 14H7C7 16.7614 9.23858 19 12 19C13.6358 19 15.0882 18.2144 16.0004 17M8 10V8M16 10V8"
        style={{ stroke: "var(--icon-contrast, white)" }}
      />
    </Component>
  ),
});

IconEmoticonExcellentFilled.displayName = "Icon.EmoticonExcellentFilled";
