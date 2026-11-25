import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconLayers = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M22 10L12 16L2 10L12 4L18.25 7.75M22 15L12 21L2 15"
      />
    </Component>
  ),
});

IconLayers.displayName = "Icon.Layers";
