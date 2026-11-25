import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const IconAttachment = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 24 24" {...props}>
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3.17467 13.0031L12.1903 3.98746C14.2405 1.93721 17.5646 1.93721 19.6149 3.98746C21.6652 6.03771 21.6652 9.36183 19.6149 11.4121L10.5993 20.4277C9.23245 21.7945 7.01637 21.7945 5.64954 20.4277C4.28271 19.0609 4.28271 16.8448 5.64954 15.4779L14.3116 6.81589C14.995 6.13247 16.1031 6.13247 16.7865 6.81589C17.4699 7.49931 17.4699 8.60734 16.7865 9.29076L9.18507 16.8922"
      />
    </Component>
  ),
});

IconAttachment.displayName = "Icon.Attachment";
