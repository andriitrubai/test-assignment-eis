import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagBo = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M64 32C64 28.0858 63.296 24.3361 62.0096 20.8696L32 19.4783L1.99038 20.8695C0.704 24.3361 0 28.0858 0 32C0 35.9143 0.704 39.6639 1.99038 43.1304L32 44.5218L62.0096 43.1305C63.296 39.6639 64 35.9143 64 32Z"
      />
      <path
        fill="#6da544"
        d="M32 64C45.7589 64 57.4883 55.316 62.0096 43.1304H1.99039C6.51176 55.316 18.2411 64 32 64Z"
      />
      <path
        fill="#d80027"
        d="M1.99039 20.8696H62.0098C57.4883 8.684 45.7589 0 32 0C18.2411 0 6.51176 8.684 1.99039 20.8696Z"
      />
    </Component>
  ),
});

FlagBo.displayName = "Flag.Bo";
