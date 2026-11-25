import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconTrash = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M18.0033 8.5L18 20.0149L16.4125 21H7.47865L6 20.0263L6.00326 8.57693M10 21L10.0033 8.5M14 21L14.0033 8.5M19 5H15V3H9V5H5"
      />
    </Component>
  ),
});

IconTrash.displayName = "Icon.Trash";
