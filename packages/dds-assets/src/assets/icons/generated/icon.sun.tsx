import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconSun = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17.0001 12C17.0001 14.7614 14.7615 17 12.0001 17C9.23867 17 7.0001 14.7614 7.0001 12C7.0001 9.23858 9.23867 7 12.0001 7C13.6401 7 15.0958 7.78962 16.0075 9.00942M12.0001 4V2M12.0001 22V20M18.9283 8L20.6604 7M3.33984 17L5.07189 16M18.9283 16L20.6604 17M3.33984 7L5.07189 8"
      />
    </Component>
  ),
});

IconSun.displayName = "Icon.Sun";
