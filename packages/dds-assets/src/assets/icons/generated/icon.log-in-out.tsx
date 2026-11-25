import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconLogInOut = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M15 7L20 12L15 17M20 12H8.5M10 3H7.5C6.10218 3 5.40326 3 4.85195 3.22836C4.11687 3.53284 3.53284 4.11687 3.22836 4.85195C3 5.40326 3 6.10217 3 7.5V16.5C3 17.8978 3 18.5967 3.22836 19.1481C3.53284 19.8831 4.11687 20.4672 4.85195 20.7716C5.40326 21 6.10218 21 7.5 21H10"
      />
    </Component>
  ),
});

IconLogInOut.displayName = "Icon.LogInOut";
