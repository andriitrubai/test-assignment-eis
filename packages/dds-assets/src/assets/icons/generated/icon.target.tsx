import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconTarget = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M19 12C19 8.13401 15.866 5 12 5M19 12C19 14.1693 18.0132 16.1081 16.4641 17.3921M19 12H22M12 5C8.13401 5 5 8.13401 5 12M12 5V2M5 12C5 15.866 8.13401 19 12 19V22M5 12H2M12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12"
      />
    </Component>
  ),
});

IconTarget.displayName = "Icon.Target";
