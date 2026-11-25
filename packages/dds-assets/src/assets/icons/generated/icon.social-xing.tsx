import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconSocialXing = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M6 16H2.5L6.5 8.99997L4 4.99997H8L10.5 8.99997L8.5 12.4999M19 7.99988L15.5 14L20 22H16L11.5 14L18.5 1.99997L22.5 1.99988L21 4.49988"
      />
    </Component>
  ),
});

IconSocialXing.displayName = "Icon.SocialXing";
