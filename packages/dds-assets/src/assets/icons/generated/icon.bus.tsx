import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconBus = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 11H17M7 6H19M13 19H8V20.4C8 20.9601 8 21.2401 7.89101 21.454C7.79513 21.6422 7.64215 21.7951 7.45399 21.891C7.24008 22 6.96005 22 6.4 22H5.6C5.03995 22 4.75992 22 4.54601 21.891C4.35785 21.7951 4.20487 21.6422 4.10899 21.454C4 21.2401 4 20.9601 4 20.4V7.17C4 6 4 2 12 2C20 2 20 6 20 7.17V20.4C20 20.9601 20 21.2401 19.891 21.454C19.7951 21.6422 19.6422 21.7951 19.454 21.891C19.2401 22 18.9601 22 18.4 22H17.6C17.0399 22 16.7599 22 16.546 21.891C16.3578 21.7951 16.2049 21.6422 16.109 21.454C16 21.2401 16 20.9601 16 20.4V19M16 15H16.01M7.98999 15H7.99999"
      />
    </Component>
  ),
});

IconBus.displayName = "Icon.Bus";
