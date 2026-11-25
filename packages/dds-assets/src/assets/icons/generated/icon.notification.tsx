import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconNotification = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M20.5 17C20.5 17 19.8074 17 18.6112 17H5.38887C4.19261 17 3.59448 17 3.46179 16.9016C3.31488 16.7926 3.27626 16.7231 3.26134 16.5408C3.24788 16.3761 3.61515 15.7859 4.34968 14.6054C5.22049 13.206 6.00002 11.0902 6.00002 8C6.00002 6.4087 6.63216 4.88258 7.75738 3.75736C8.8826 2.63214 10.4087 2 12 2C13.5913 2 15.1174 2.63214 16.2427 3.75736C17.3679 4.88258 18 6.4087 18 8C18 10.3659 18.457 12.1606 19.0619 13.5M9.35419 21C10.0593 21.6224 10.9856 22 12 22C13.0145 22 13.9407 21.6224 14.6458 21"
      />
    </Component>
  ),
});

IconNotification.displayName = "Icon.Notification";
