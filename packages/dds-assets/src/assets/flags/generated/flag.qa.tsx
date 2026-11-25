import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagQa = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#751a46"
        d="M64 32C64 14.327 49.673 0 32 0C25.74 0 19.9008 1.79937 14.9685 4.90637L21.9826 7.8865L12.5218 11.9062L21.9826 15.9259L12.5218 19.9454L21.9826 23.9648L12.5218 27.9836L21.9826 32.0023L12.5218 36.0218L21.9826 40.041L12.5218 44.0599L21.9826 48.0791L12.5218 52.0986L21.9826 56.1175L14.9716 59.096C19.9033 62.2015 25.7413 64 32 64C49.673 64 64 49.673 64 32Z"
      />
    </Component>
  ),
});

FlagQa.displayName = "Flag.Qa";
