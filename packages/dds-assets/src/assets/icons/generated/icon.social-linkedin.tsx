import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconSocialLinkedin = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5.99895 16.9426V9.85481C5.99895 8.9868 5.28368 8.28909 4.39502 8.28909H3.60389C2.71524 8.28909 2 8.99212 2 9.85481V20.09H6.00434M13.1839 16.9426V15.0576C13.1839 11.3831 18.0119 11.0849 18.0119 15.0576V18.5137C18.0119 19.387 18.7272 20.0952 19.6104 20.0952H20.4015C21.2847 20.0952 22 19.3923 22 18.519V12.9115C22 6.71286 14.8583 6.93653 13.1785 9.9879V9.86543C13.1785 8.99741 12.4687 8.29437 11.5854 8.29437H10.7997C9.91647 8.29437 9.20663 8.99741 9.20663 9.86543V20.0952H13.1839M3.99344 5.898C2.89888 5.898 2.01021 5.0247 2.01021 3.949C2.01021 2.8733 2.89888 2 3.99344 2C5.08801 2 5.97665 2.8733 5.97665 3.949"
      />
    </Component>
  ),
});

IconSocialLinkedin.displayName = "Icon.SocialLinkedin";
