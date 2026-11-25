import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagBf = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#d80027"
        d="M0 32C0 14.327 14.327 0 32 0C49.673 0 64 14.327 64 32C62.6087 32 32 36.1739 32 36.1739L0 32Z"
      />
      <path fill="#6da544" d="M64 32C64 49.673 49.673 64 32 64C14.327 64 0 49.673 0 32" />
      <path
        fill="#ffda44"
        d="M31.9999 20.8696L34.417 28.3094H42.2404L35.9114 32.9076L38.3286 40.3479L31.9999 35.7498L25.671 40.3479L28.0886 32.9076L21.7595 28.3094H29.5825L31.9999 20.8696Z"
      />
    </Component>
  ),
});

FlagBf.displayName = "Flag.Bf";
