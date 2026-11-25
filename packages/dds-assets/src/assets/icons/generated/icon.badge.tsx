import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconBadge = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M18.85 5.43L20.81 5.78L20.31 9.32L22.8 11.89L20.31 14.46L20.81 18L17.29 18.62L15.61 21.78L13.44 20.72L12.4 20.21L9.19 21.78L7.51 18.62L3.99 18L4.49 14.46L2 11.89L4.49 9.32L3.99 5.78L7.51 5.16L9.19 2L12.4 3.57L15.61 2L16.46 3.6M8.4 11.89L11.4 14.89L16.4 8.89"
      />
    </Component>
  ),
});

IconBadge.displayName = "Icon.Badge";
