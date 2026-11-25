import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagIn = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path fill="#ff9811" d="M32 0C19.3125 0 8.34999 7.3875 3.17499 18.0875H60.825C55.65 7.3875 44.6875 0 32 0Z" />
      <path
        fill="#6da544"
        d="M32 64C44.6875 64 55.65 56.6125 60.825 45.9125H3.17499C8.34999 56.6125 19.3125 64 32 64Z"
      />
    </Component>
  ),
});

FlagIn.displayName = "Flag.In";
