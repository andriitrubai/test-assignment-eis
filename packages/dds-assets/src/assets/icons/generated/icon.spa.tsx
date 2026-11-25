import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconSpa = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 17C12 17 12 11 20 11V12C20 16.42 16.42 20 12 20C7.58 20 4 16.42 4 12V11C7.26 11 9.19 11.99 10.33 13.17M13.92 5.34C13.06 4.06 12 3 12 3C12 3 9 6 9 8C11 9 12 10 12 10C12 10 13 9 15 8"
      />
    </Component>
  ),
});

IconSpa.displayName = "Icon.Spa";
