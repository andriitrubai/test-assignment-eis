import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagCr = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#d80027"
        d="M62.0096 20.8696H1.99038C0.704125 24.3363 0 28.0858 0 32C0 35.9143 0.704125 39.6638 1.99038 43.1304H62.0098C63.296 39.6638 64 35.9143 64 32C64 28.0858 63.296 24.3363 62.0096 20.8696Z"
      />
      <path fill="#0052b4" d="M32 0C22.3011 0 13.6107 4.3155 7.74237 11.1304H56.2575C50.3892 4.3155 41.6989 0 32 0Z" />
      <path
        fill="#0052b4"
        d="M56.2576 52.8696H7.74237C13.6107 59.6845 22.3011 64 32 64C41.6989 64 50.3892 59.6845 56.2576 52.8696Z"
      />
    </Component>
  ),
});

FlagCr.displayName = "Flag.Cr";
