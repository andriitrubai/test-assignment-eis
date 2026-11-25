import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconSocialInstagram = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M13.7679 21H6.26786C4.44643 21 3 19.5536 3 17.7321V6.26786C3 4.44643 4.44643 3 6.26786 3H17.7321C19.5536 3 21 4.44643 21 6.26786V17.7321C21 19.5536 19.5536 21 17.7321 21H17.0357M8 11.2454C8.42004 9.11188 10.5202 7.65481 12.7254 8.07112C14.8781 8.48742 16.3483 10.569 15.9282 12.7546C15.5082 14.8881 13.408 16.3452 11.2028 15.9289C10.2052 15.7207 9.36513 15.2003 8.73507 14.4198M17 7H17.01"
      />
    </Component>
  ),
});

IconSocialInstagram.displayName = "Icon.SocialInstagram";
