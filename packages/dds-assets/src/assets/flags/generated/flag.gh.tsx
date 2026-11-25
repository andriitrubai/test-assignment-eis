import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagGh = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M0 32C0 35.9142 0.704125 39.6637 1.99038 43.1304L32 44.5217L62.0096 43.1305C63.296 39.6637 64 35.9142 64 32C64 28.0857 63.296 24.3362 62.0096 20.8696L32 19.4782L1.99038 20.8695C0.704125 24.3362 0 28.0857 0 32Z"
      />
      <path fill="#d80027" d="M32 0C18.2411 0 6.51173 8.684 1.99036 20.8696H62.0097C57.4882 8.684 45.7589 0 32 0Z" />
      <path
        fill="#496e2d"
        d="M62.0096 43.1304H1.99036C6.51173 55.3159 18.2411 64 32 64C45.7589 64 57.4882 55.3159 62.0096 43.1304Z"
      />
      <path
        fill="#000"
        d="M31.9998 20.8696L34.7623 29.3721H43.7033L36.4704 34.6275L39.2329 43.1304L31.9998 37.8754L24.7666 43.1304L27.5296 34.6275L20.2968 29.3721H29.2373L31.9998 20.8696Z"
      />
    </Component>
  ),
});

FlagGh.displayName = "Flag.Gh";
