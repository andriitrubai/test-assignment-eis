import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagMg = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M32 64C49.6731 64 64 49.6731 64 32C64 14.3269 49.6731 0 32 0C14.3269 0 0 14.3269 0 32C0 49.6731 14.3269 64 32 64Z"
      />
      <path
        fill="#6da544"
        d="M20.8696 32V62.0096C24.3361 63.296 28.0858 64 32 64C49.673 64 64 49.673 64 32C64 14.327 20.8696 32 20.8696 32Z"
      />
      <path fill="#d80027" d="M32 0C28.0858 0 24.3361 0.704125 20.8696 1.99038V32H64C64 14.327 49.673 0 32 0Z" />
    </Component>
  ),
});

FlagMg.displayName = "Flag.Mg";
