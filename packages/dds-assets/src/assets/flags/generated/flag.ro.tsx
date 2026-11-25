import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagRo = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M43.1304 1.99025C39.6636 0.704125 35.9143 1.66372e-08 32 1.66372e-08C28.0858 -0.000124983 24.3363 0.704125 20.8696 1.99025L18.087 31.9999L20.8696 62.0095C24.3361 63.296 28.0856 64 32 64C35.9141 64 39.6638 63.296 43.1304 62.0095L45.9129 32L43.1304 1.99025Z"
      />
      <path
        fill="#d80027"
        d="M64 32C64 18.2412 55.316 6.51161 43.1304 1.99036V62.0099C55.316 57.4881 63.9999 45.759 64 32Z"
      />
      <path
        fill="#0052b4"
        d="M0 31.9999C0 45.759 8.684 57.4881 20.8694 62.0097L20.8695 1.99048C8.684 6.51173 0 18.241 0 31.9999Z"
      />
    </Component>
  ),
});

FlagRo.displayName = "Flag.Ro";
