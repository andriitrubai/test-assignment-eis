import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const FlagGa = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="0 0 64 64" size="64" {...props}>
      <path
        fill="#ffda44"
        d="M62.0096 43.1304C63.296 39.6639 64 35.9143 64 32C64 28.0858 63.296 24.3364 62.0096 20.8696L32 18.087L1.99038 20.8696C0.704125 24.3364 0 28.0858 0 32C0 35.9143 0.704125 39.6639 1.99038 43.1304L32 45.913L62.0096 43.1304Z"
      />
      <path
        fill="#0052b4"
        d="M32 64C45.7587 64 57.4882 55.316 62.0095 43.1304H1.99023C6.51173 55.316 18.241 64 32 64Z"
      />
      <path fill="#6da544" d="M32 0C18.241 0 6.51173 8.684 1.99023 20.8696H62.0096C57.4882 8.684 45.7587 0 32 0Z" />
    </Component>
  ),
});

FlagGa.displayName = "Flag.Ga";
