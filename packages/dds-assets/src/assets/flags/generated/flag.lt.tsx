import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagLt = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#6da544"
        d="M62.0096 43.1304C63.296 39.6639 64 35.9142 64 32C64 28.0857 63.296 24.3361 62.0096 20.8696L32 18.087L1.99038 20.8696C0.704 24.3361 0 28.0857 0 32C0 35.9142 0.704 39.6639 1.99038 43.1304L32 45.913L62.0096 43.1304Z"
      />
      <path
        fill="#ffda44"
        d="M62.0096 20.8696C57.4882 8.684 45.7589 0 32 0C18.2411 0 6.51175 8.684 1.99037 20.8696H62.0096Z"
      />
      <path
        fill="#d80027"
        d="M32 64C45.7589 64 57.4882 55.316 62.0096 43.1304H1.99037C6.51175 55.316 18.2411 64 32 64Z"
      />
    </Component>
  ),
});

FlagLt.displayName = "Flag.Lt";
