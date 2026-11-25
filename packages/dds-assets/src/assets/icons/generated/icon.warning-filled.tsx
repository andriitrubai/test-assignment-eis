import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconWarningFilled = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23ZM12 13.5C12.5523 13.5 13 13.0523 13 12.5L13 6C13 5.44772 12.5523 5 12 5C11.4477 5 11 5.44772 11 6L11 12.5C11 13.0523 11.4477 13.5 12 13.5ZM12 19C12.5523 19 13 18.5523 13 18L13 16.5C13 15.9477 12.5523 15.5 12 15.5C11.4477 15.5 11 15.9477 11 16.5L11 18C11 18.5523 11.4477 19 12 19Z"
      />
    </Component>
  ),
});

IconWarningFilled.displayName = "Icon.WarningFilled";
