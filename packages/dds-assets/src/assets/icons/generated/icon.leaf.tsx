import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconLeaf = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 22V7M12 14.27L8.88 12.18M12.17 16.63L15.55 14.04M12.2 11.45L14.48 9.52M12 20C12 20 19 19 19 14C19 7 12 2 12 2C12 2 5 7 5 14C5 16.82 7.23 18.37 9.17 19.18"
      />
    </Component>
  ),
});

IconLeaf.displayName = "Icon.Leaf";
