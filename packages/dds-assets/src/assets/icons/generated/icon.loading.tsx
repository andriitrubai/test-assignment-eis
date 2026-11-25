import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconLoading = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12.4706 4C7.79241 4 4 7.58172 4 12C4 16.4183 7.79241 20 12.4706 20C15.7486 20 18.5918 18.2414 20 15.6686"
      />
    </Component>
  ),
});

IconLoading.displayName = "Icon.Loading";
