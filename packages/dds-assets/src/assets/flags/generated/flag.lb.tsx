import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagLb = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path fill="#d80027" d="M32 0C19.3132 0 8.35123 7.38313 3.17523 18.087H60.8246C55.6487 7.38313 44.6866 0 32 0Z" />
      <path
        fill="#d80027"
        d="M32 64C44.6866 64 55.6487 56.6169 60.8247 45.913H3.17523C8.35123 56.6169 19.3132 64 32 64Z"
      />
      <path fill="#6da544" d="M40.3478 37.5653L32 22.2609L23.6521 37.5653H29.913V41.7391H34.087V37.5653H40.3478Z" />
    </Component>
  ),
});

FlagLb.displayName = "Flag.Lb";
