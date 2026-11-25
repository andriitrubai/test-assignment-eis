import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconEmoticonAwfulFilled = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path
        strokeLinecap="round"
        strokeWidth="2"
        d="M10 10L6 8M14 10L18 8M8 12V10M16 12V10M8 18C8.86287 16.794 10.3323 16 12 16C13.6677 16 15.1371 16.794 16 18"
        style={{ stroke: "var(--icon-contrast, white)" }}
      />
    </Component>
  ),
});

IconEmoticonAwfulFilled.displayName = "Icon.EmoticonAwfulFilled";
