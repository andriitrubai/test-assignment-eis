import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconEmoticonPoorFilled = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path
        strokeLinecap="round"
        strokeWidth="2"
        d="M8 17C8.86287 15.794 10.3323 15 12 15C13.6677 15 15.1371 15.794 16 17M8 10V8M16 10V8"
        style={{ stroke: "var(--icon-contrast, white)" }}
      />
    </Component>
  ),
});

IconEmoticonPoorFilled.displayName = "Icon.EmoticonPoorFilled";
