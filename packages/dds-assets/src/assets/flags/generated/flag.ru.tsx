import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagRu = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#0052b4"
        d="M62.0096 43.1304C63.296 39.6638 64 35.9143 64 32C64 28.0858 63.296 24.3363 62.0096 20.8696H1.99038C0.704125 24.3363 0 28.0858 0 32C0 35.9143 0.704125 39.6638 1.99038 43.1304L32 45.913L62.0096 43.1304Z"
      />
      <path
        fill="#d80027"
        d="M32 64C45.7589 64 57.4882 55.316 62.0096 43.1304H1.99037C6.51175 55.316 18.2411 64 32 64Z"
      />
    </Component>
  ),
});

FlagRu.displayName = "Flag.Ru";
