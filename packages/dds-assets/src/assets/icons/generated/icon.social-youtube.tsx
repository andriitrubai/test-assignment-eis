import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconSocialYoutube = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M14.0298 20H4.99405C2.76786 20 1 18.2295 1 16V8C1 5.77049 2.76786 4 4.99405 4H19.006C21.2321 4 23 5.77049 23 8V16C23 18.2295 21.2321 20 19.006 20H18.0238M10 12.9836V16L16 12L10 8"
      />
    </Component>
  ),
});

IconSocialYoutube.displayName = "Icon.SocialYoutube";
