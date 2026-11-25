import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconRotate = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 5C7.58172 5 4 8.58172 4 13C4 14.2552 4.28906 15.4428 4.80423 16.5M18 18.2916C18.382 17.8589 18.7179 17.3844 19 16.876C19.5611 15.8649 19.9094 14.7194 19.9846 13.5M18.6153 8.5C18.9336 8.96694 19.2037 9.46932 19.4185 10M7 19.2454C8.3696 20.3433 10.1081 21 12 21C12.7747 21 13.5236 20.8899 14.232 20.6845C14.4938 20.6086 14.75 20.5197 15 20.4185M10.9797 2L14.3114 5.33172L10.9797 8.66345"
      />
    </Component>
  ),
});

IconRotate.displayName = "Icon.Rotate";
