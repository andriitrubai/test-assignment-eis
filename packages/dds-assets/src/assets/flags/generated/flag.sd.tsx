import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagSd = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M3.17525 18.087C1.141 22.294 0 27.0136 0 32C0 36.9864 1.141 41.706 3.17525 45.913L32 48.6956L60.8247 45.913C62.859 41.706 64 36.9864 64 32C64 27.0136 62.859 22.294 60.8247 18.087L32 15.3044L3.17525 18.087Z"
      />
      <path
        fill="#000"
        d="M3.17639 45.913C8.35214 56.6169 19.3133 64 32 64C44.6868 64 55.6479 56.6169 60.8236 45.913H3.17639Z"
      />
      <path
        fill="#d80027"
        d="M3.17639 18.087H60.8236C55.6479 7.38313 44.6868 0 32 0C19.3133 0 8.35214 7.38313 3.17639 18.087Z"
      />
      <path
        fill="#496e2d"
        d="M9.3725 9.3725C-3.12425 21.8692 -3.12425 42.1306 9.3725 54.6275C14.5366 49.4634 19.5033 44.4967 32 32L9.3725 9.3725Z"
      />
    </Component>
  ),
});

FlagSd.displayName = "Flag.Sd";
