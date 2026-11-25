import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagPe = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#d80027"
        d="M64 32C64 18.2413 55.316 6.51176 43.1304 1.99051V62.0099C55.316 57.4883 64 45.759 64 32Z"
      />
      <path fill="#d80027" d="M0 32C0 45.759 8.684 57.4883 20.8696 62.0098V1.99051C8.684 6.51176 0 18.2413 0 32Z" />
    </Component>
  ),
});

FlagPe.displayName = "Flag.Pe";
