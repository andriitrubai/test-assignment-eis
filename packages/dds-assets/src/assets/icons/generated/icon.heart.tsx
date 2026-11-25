import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconHeart = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M14.7269 18.347C17.5399 15.9281 22.6481 12.5506 20.4765 8.2144C18.8563 4.95947 14.3669 3.85592 12.0041 6.75414C9.39368 3.5438 4.43171 5.02635 3.22779 8.88322C1.64131 13.9662 8.75234 18.1018 11.8578 21"
      />
    </Component>
  ),
});

IconHeart.displayName = "Icon.Heart";
