import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconSocialFacebook = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M13 17.9821V14H15.9754L16.7951 10H13V7C13 6.35714 13.3443 6 14 6H17.5V2H14C11 2 9.00004 4 9.00004 7.125V10H6L6 14H9.00004L9 22H13"
      />
    </Component>
  ),
});

IconSocialFacebook.displayName = "Icon.SocialFacebook";
