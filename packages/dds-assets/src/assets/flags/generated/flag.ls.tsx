import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagLs = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M0 32C0 36.9862 1.14088 41.706 3.17525 45.913L32 47.3044L60.8247 45.9131C62.8591 41.706 64 36.9862 64 32C64 27.0138 62.8591 22.294 60.8247 18.087L32 16.6956L3.17525 18.0869C1.14088 22.294 0 27.0138 0 32Z"
      />
      <path
        fill="#6da544"
        d="M32 64C44.6866 64 55.6487 56.6169 60.8247 45.913H3.17525C8.35125 56.6169 19.3132 64 32 64Z"
      />
      <path fill="#0052b4" d="M32 0C19.3132 0 8.35125 7.38313 3.17525 18.087H60.8246C55.6487 7.38313 44.6866 0 32 0Z" />
      <path
        fill="#000"
        d="M34.087 31.3044V23.6523H29.9131V31.3044L24.8719 36.3458C26.338 38.7458 28.9819 40.3479 32.0001 40.3479C35.0184 40.3479 37.6621 38.7458 39.1284 36.3458L34.087 31.3044Z"
      />
    </Component>
  ),
});

FlagLs.displayName = "Flag.Ls";
