import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconSocialPinterest = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M8.00006 22.0002L10.5001 10.5002M4.74439 18.8834C0.940602 14.8775 1.10702 8.54791 5.11288 4.74412C9.11875 0.940331 15.4485 1.10667 19.2523 5.11254C23.0561 9.11841 22.8897 15.4482 18.8838 19.252C17.0235 21.0172 14.5629 21.9978 12.0013 21.9978M6.70163 14.8061C5.14921 11.8842 6.25888 8.25135 9.18437 6.70086C12.1099 5.15036 15.7471 6.25876 17.2995 9.18063C17.7591 10.0482 18.0001 11.011 18.0001 11.9906C18.0001 15.2987 15.5341 17.9014 12.4461 16.7036C11.0001 16.1426 10.0001 14.5002 10.0001 13.5002"
      />
    </Component>
  ),
});

IconSocialPinterest.displayName = "Icon.SocialPinterest";
