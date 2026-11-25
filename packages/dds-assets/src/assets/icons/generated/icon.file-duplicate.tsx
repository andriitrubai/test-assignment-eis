import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconFileDuplicate = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M4 17V4.75875C4 3.7875 4.83077 3 5.85538 3H16M8.85 7H19.15C19.6194 7 20 7.38056 20 7.85V20.15C20 20.6194 19.6194 21 19.15 21H8.85C8.38056 21 8 20.6194 8 20.15V7.85C8 7.38056 8.38056 7 8.85 7Z"
      />
    </Component>
  ),
});

IconFileDuplicate.displayName = "Icon.FileDuplicate";
