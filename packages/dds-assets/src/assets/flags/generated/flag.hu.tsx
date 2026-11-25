import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagHu = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#f1f5f9"
        d="M1.99038 20.8696C0.704125 24.3364 0 28.0858 0 32C0 35.9143 0.704125 39.6639 1.99038 43.1304L32 45.913L62.0096 43.1304C63.2959 39.6639 64 35.9143 64 32C64 28.0858 63.2959 24.3364 62.0096 20.8696L32 18.087L1.99038 20.8696Z"
      />
      <path fill="#d80027" d="M32 0C18.2413 0 6.51176 8.684 1.99051 20.8696H62.0099C57.4883 8.684 45.759 0 32 0Z" />
      <path
        fill="#6da544"
        d="M32 64C45.759 64 57.4883 55.316 62.0098 43.1304H1.99051C6.51176 55.316 18.2413 64 32 64Z"
      />
    </Component>
  ),
});

FlagHu.displayName = "Flag.Hu";
