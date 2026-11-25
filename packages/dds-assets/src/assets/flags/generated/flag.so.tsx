import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagSo = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#338af3"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#f1f5f9"
        d="M32 16.6956L35.4535 27.3242H46.629L37.5877 33.893L41.0412 44.5217L32 37.9529L22.9587 44.5217L26.4122 33.893L17.3708 27.3242H28.5465L32 16.6956Z"
      />
    </Component>
  ),
});

FlagSo.displayName = "Flag.So";
