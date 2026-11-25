import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagTd = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M32 0C28.0858 0 24.3361 0.704125 20.8696 1.99038L19.4783 32L20.8695 62.0096C24.3361 63.296 28.0858 64 32 64C35.9143 64 39.6639 63.296 43.1304 62.0096L44.5218 32L43.1305 1.99038C39.6639 0.704125 35.9143 0 32 0Z"
      />
      <path
        fill="#d80027"
        d="M64 32C64 18.2411 55.316 6.51173 43.1304 1.99036V62.0097C55.316 57.4882 64 45.7589 64 32Z"
      />
      <path
        fill="#0052b4"
        d="M20.8696 62.0096V1.99036C8.684 6.51173 0 18.2411 0 32C0 45.7589 8.684 57.4882 20.8696 62.0096Z"
      />
    </Component>
  ),
});

FlagTd.displayName = "Flag.Td";
