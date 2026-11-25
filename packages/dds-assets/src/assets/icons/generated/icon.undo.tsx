import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconUndo = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5.5 8L14 8C16.7614 8 19 10.2386 19 13C19 15.7614 16.7614 18 14 18H10M8 5L5 8L8 11"
      />
    </Component>
  ),
});

IconUndo.displayName = "Icon.Undo";
