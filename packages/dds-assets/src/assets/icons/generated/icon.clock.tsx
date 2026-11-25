import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconClock = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17.4545 20.3828C15.8859 21.4056 14.0123 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 14.0123 21.4056 15.8859 20.3828 17.4545M12 6.54545V12L15.6364 13.8182"
      />
    </Component>
  ),
});

IconClock.displayName = "Icon.Clock";
