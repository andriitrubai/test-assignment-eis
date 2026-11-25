import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconSocialIssuu = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M9.5 7.66891C10.2354 7.24348 11.0892 7 12 7C14.7614 7 17 9.23857 17 12C17 14.7614 14.7614 17 12 17C9.23857 17 7 14.7614 7 12C7 11.2883 7.14867 10.6114 7.41667 9.99858M12 21C16.9705 21 21 16.9705 21 12C21 7.02944 16.9705 3 12 3C9.62852 3 3 3 3 3C3 3 3.00001 9.40092 3.00001 12C3.00001 15.816 5.3749 19.0773 8.72727 20.3864"
      />
    </Component>
  ),
});

IconSocialIssuu.displayName = "Icon.SocialIssuu";
