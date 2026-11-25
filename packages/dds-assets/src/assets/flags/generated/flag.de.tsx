import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagDe = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M1.99036 43.1304C6.51173 55.3159 18.2411 64 32 64C45.7589 64 57.4882 55.3159 62.0096 43.1304L32 40.3479L1.99036 43.1304Z"
      />
      <path
        fill="#000"
        d="M32 0C18.2411 0 6.51173 8.684 1.99036 20.8696L32 23.6521L62.0096 20.8695C57.4882 8.684 45.7589 0 32 0Z"
      />
      <path
        fill="#d80027"
        d="M1.99038 20.8696C0.704125 24.3363 0 28.0858 0 32C0 35.9143 0.704125 39.6638 1.99038 43.1304H62.0098C63.296 39.6638 64 35.9143 64 32C64 28.0858 63.296 24.3363 62.0096 20.8696H1.99038Z"
      />
    </Component>
  ),
});

FlagDe.displayName = "Flag.De";
