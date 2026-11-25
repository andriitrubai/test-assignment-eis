import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagLv = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#a2001d"
        d="M32 0C17.2151 0 4.77436 10.0276 1.10236 23.6521H62.8977C59.2256 10.0276 46.7849 0 32 0Z"
      />
      <path
        fill="#a2001d"
        d="M32 64C46.7849 64 59.2256 53.9724 62.8976 40.3479H1.10236C4.77436 53.9722 17.2151 64 32 64Z"
      />
    </Component>
  ),
});

FlagLv.displayName = "Flag.Lv";
