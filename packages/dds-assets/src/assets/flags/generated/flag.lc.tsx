import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagLc = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#338af3"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path fill="#f1f5f9" d="M20.1739 43.1304H43.8261L32 15.3044L20.1739 43.1304Z" />
      <path fill="#2e3a4d" d="M24.2839 40.3479L32 22.7968L39.7161 40.3479H24.2839Z" />
      <path fill="#ffda44" d="M20.1739 43.1304H43.8261L32 32L20.1739 43.1304Z" />
    </Component>
  ),
});

FlagLc.displayName = "Flag.Lc";
