import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconCursorClick = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M13 22L16.009 16.334C16.0513 16.2555 16.0725 16.2162 16.0996 16.1818C16.1238 16.1513 16.1514 16.1237 16.1819 16.0995C16.2163 16.0724 16.2555 16.0512 16.3341 16.0089L20.9615 13.5172C21.4902 13.2326 21.7545 13.0902 21.8213 12.919C21.8794 12.7704 21.863 12.603 21.7773 12.4685C21.6785 12.3134 21.3916 12.225 20.8178 12.0483L9.58978 8.58963C9.12104 8.44524 8.88666 8.37305 8.72836 8.43114C8.59048 8.48173 8.48182 8.59039 8.43123 8.72827C8.37313 8.88657 8.44533 9.12094 8.58972 9.58969L10.319 15.2037L11.1837 18.0107L11.3999 18.7124M9.14453 3.64444V2.14444M5.20519 5.2051L4.14453 4.14444M5.20519 13.1444L4.14453 14.2051M13.1445 5.2051L14.2052 4.14444M3.64453 9.14444H2.14453"
      />
    </Component>
  ),
});

IconCursorClick.displayName = "Icon.CursorClick";
