import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagMl = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M43.1304 1.99038C39.6637 0.704125 35.9142 0 32 0C28.0857 0 24.3362 0.704125 20.8696 1.99038L18.087 32L20.8696 62.0096C24.3362 63.296 28.0857 64 32 64C35.9142 64 39.6637 63.296 43.1304 62.0096L45.913 32L43.1304 1.99038Z"
      />
      <path
        fill="#d80027"
        d="M64 32C64 18.2413 55.316 6.51176 43.1304 1.99051V62.0099C55.316 57.4883 64 45.759 64 32Z"
      />
      <path fill="#6da544" d="M0 32C0 45.759 8.684 57.4883 20.8696 62.0098V1.99051C8.684 6.51176 0 18.2413 0 32Z" />
    </Component>
  ),
});

FlagMl.displayName = "Flag.Ml";
