import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconLinkExternal = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 19L14 10M9.51472 6L18 6L18 14.4853"
      />
    </Component>
  ),
});

IconLinkExternal.displayName = "Icon.LinkExternal";
