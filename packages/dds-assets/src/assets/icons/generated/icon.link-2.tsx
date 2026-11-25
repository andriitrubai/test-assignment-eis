import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconLink2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M7.75744 10.5858L4.92901 13.4142C3.36692 14.9763 3.36692 17.509 4.92901 19.0711C6.49111 20.6332 9.02377 20.6332 10.5859 19.0711L13.4143 16.2426M16.2427 13.4142L19.0711 10.5858C20.6332 9.02369 20.6332 6.49103 19.0711 4.92894C17.5091 3.36684 14.9764 3.36684 13.4143 4.92894L10.5859 7.75736M8.46455 15.5355L15.5356 8.46447"
      />
    </Component>
  ),
});

IconLink2.displayName = "Icon.Link2";
