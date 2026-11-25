import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconExpand2 = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 4.00049L20 4.00049V12.0005M12 20H4V12M16 8L8 16"
      />
    </Component>
  ),
});

IconExpand2.displayName = "Icon.Expand2";
